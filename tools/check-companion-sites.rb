# frozen_string_literal: true

# Run after bundle exec jekyll build. --switches also renders the affected pages
# with one site disabled at a time, without editing configuration or writing _site.
require "json"
require "uri"
require "find"

flags = JSON.parse(File.read("_data/companion_sites.json"))
routes = {
  "gmf" => %w[technical/gmf-studio readers/atlas],
  "poteto" => %w[technical/agentic-engineering technical/poteto-pstack-trust-before-scale
                 technical/all-code-is-slop-verification-evidence technical/xqc-ai-livestream
                 technical/pstack-six-skills-workday technical/poteto-work-handoff readers/atlas],
  "portrait" => %w[photography photography/learn photography/models photography/portrait-style
                   photography/swanky-ji-open-worlds jinpingmei/comic/cast games/plum
                   jinpingmei/photobook/pan-jinlian-she-sees-it-first readers/atlas],
  "marvel" => %w[readers/atlas]
}
homes = routes.keys.to_h do |key|
  home = flags.fetch(key).fetch("home")
  [key, URI(home).host]
end

def check(path, html, routes, homes, flags)
  hosts = html.scan(/[\w.-]{1,150}\.chatgpt\.site/i).uniq.sort
  expected = routes.filter_map do |key, pages|
    homes.fetch(key) if flags["enabled"] && flags[key]["enabled"] && pages.include?(path)
  end.sort
  abort "#{path}: expected #{expected}, found #{hosts}" unless hosts == expected
  landing = routes.keys.find do |key|
    flags["enabled"] && flags[key]["enabled"] && flags[key].fetch("landings").key?("/#{path}/")
  end
  scripts = html.scan(/<script\b[^>]*companion-arrival\.js[^>]*>/)
  abort "#{path}: unexpected arrival script count" unless scripts.size == (landing ? 1 : 0)
  if landing
    site = flags.fetch(landing)
    topics = site.fetch("landings").fetch("/#{path}/").join(",")
    script = scripts.first
    { "path" => "/#{path}/", "source" => site.fetch("source"), "campaign" => site.fetch("campaign"), "topics" => topics }.each do |field, value|
      abort "#{path}: bad #{field}" unless script.include?(%(data-#{field}="#{value}"))
    end
    abort "#{path}: bad alias" unless script.include?('data-english-alias="true"') == !!site["english_alias"]
  end
  return unless routes.values.any? { |pages| pages.include?(path) }

  abort "#{path}: empty link" if html.match?(/<a\b[^>]*\bhref=["']["']/i)
  if path == "photography/models" && html.match?(%r{<aside\b[^>]*>\s*</aside>})
    abort "#{path}: empty aside after disabling portrait"
  end
  anchors = {
    "technical/gmf-studio" => %w[counter receipt voices],
    "technical/all-code-is-slop-verification-evidence" => %w[pr-lab],
    "technical/xqc-ai-livestream" => %w[frame-lab],
    "photography/portrait-style" => %w[ps-title prints],
    "readers/atlas" => %w[art-portrait-style tech-lauren-tan tech-gmf-studio]
  }
  anchors.fetch(path, []).each do |id|
    abort "#{path}: missing or duplicate ##{id}" unless html.scan(%(id="#{id}")).length == 1
  end
end

paths = routes.values.flatten.uniq
if ARGV.include?("--switches")
  require "jekyll"
  Jekyll::PluginManager.require_from_bundler
  site = Jekyll::Site.new(Jekyll.configuration("quiet" => true))
  site.read
  site.generate
  config = site.data.fetch("companion_sites")
  pages = (site.pages + site.posts.docs).select { |p| paths.include?(p.url[1...-1]) }
  abort "Missing pages: #{paths - pages.map { |p| p.url[1...-1] }}" unless pages.size == paths.length
  (["none"] + routes.keys + ["all"]).each do |disabled|
    config["enabled"] = disabled != "all"
    routes.each_key { |key| config.fetch(key)["enabled"] = key != disabled }
    pages.each do |page|
      original = page.content
      html = Jekyll::Renderer.new(site, page).run
      check(page.url[1...-1], html, routes, homes, config)
      page.content = original
    end
    puts "disabled=#{disabled} pages=#{pages.size} OK"
  end
  # The photography menu must still open a local reading page when lessons are hidden.
  if Jekyll.env == "production"
    require "nokogiri"
    photo = pages.find { |p| p.url == "/photography/" }
    links = site.data.fetch("navigation").fetch("links")
    [false, true].each do |launched|
      site.data["photo_learn"]["launched"] = launched
      original = photo.content
      doc = Nokogiri::HTML(Jekyll::Renderer.new(site, photo).run)
      photo.content = original
      parent = doc.css("#primary-navigation .dropdown > a").find { |a| a.at_css("span")&.text == links["reading"]["label"] }
      target = links.fetch(launched ? "learn" : "notes").fetch("url")
      abort "reading dropdown target" unless parent && parent["href"] == target
      %w[#primary-navigation #site-overview].each do |id|
        urls = doc.css("#{id} a").map { |a| a["href"] }
        abort "photo lessons in #{id}" unless urls.include?(links["learn"]["url"]) == launched
        abort "missing local study" unless urls.include?(links["portrait"]["url"]) && urls.include?(links["notes"]["url"])
      end
      puts "photo_learn=#{launched} menu and overview OK"
    end
  end
  exit
end

%w[feed.xml llms.txt assets/technical/gmf-studio/quotes.csv assets/js/gmf-studio.js].each do |file|
  abort "Missing #{file}" unless File.file?("_site/#{file}")
end
seen = []
count = 0
Find.find("_site") do |file|
  next unless file.match?(/\.(html?|xml|txt|js|mjs|json|csv|css|svg|webmanifest|md|yml)\z/i) && File.file?(file)
  path = file.delete_prefix("_site/").delete_suffix("/index.html")
  html = File.binread(file)
  count += 1
  next unless paths.include?(path) || html.include?("chatgpt.site") || html.include?("companion-arrival.js")
  check(path, html, routes, homes, flags)
  seen << path
end
abort "Missing pages: #{paths - seen}" unless (paths - seen).empty?
puts "scanned=#{count} pages=#{paths.size} feed, downloads and site links OK"
