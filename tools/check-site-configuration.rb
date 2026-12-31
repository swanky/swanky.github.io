# frozen_string_literal: true

# Run after a production Jekyll build. Only reads local data and rendered files.
require "cgi"
require "date"
require "json"
require "nokogiri"
require "time"
require "uri"
require "yaml"

def page(path)
  Nokogiri::HTML(File.read("_site#{path}index.html", encoding: "UTF-8"))
end

def hrefs(doc, selector)
  doc.css(selector).map { |a| a["href"] }
end

def structured_data(doc)
  doc.css('script[type="application/ld+json"]').flat_map do |script|
    record = JSON.parse(script.text)
    record.fetch("@graph", [record])
  end
end

def profiles(doc)
  structured_data(doc).select { |item| item.key?("sameAs") }
end

config = YAML.safe_load_file("_config.yml", aliases: true)
nav = JSON.parse(File.read("_data/navigation.json"))
topics = JSON.parse(File.read("_data/contact_topics.json"))
social = YAML.safe_load_file("_data/social_links.yml")
email = config.fetch("email")
home = page("/")
menu = hrefs(home, "#primary-navigation a")
overview = hrefs(home, "#site-overview a")
footer = hrefs(home, ".footer-nav a")

learn_live = YAML.safe_load_file("_data/photo_learn.yml", permitted_classes: [Date], aliases: true).fetch("launched")
nav.fetch("links").each do |id, item|
  url = item["url"]
  next unless url
  next if id == "learn" && !learn_live
  next if %w[feed contact].include?(id)

  abort "missing from menu: #{url}" unless menu.include?(url) || id == "readers"
  abort "missing from overview: #{url}" unless overview.include?(url)
end

expected_footer = nav.fetch("footer").map { |id| nav.fetch("links").fetch(id).fetch("url") }
abort "footer order" unless footer == expected_footer
targets = (menu + overview + footer).uniq
targets.each do |target|
  next if target == "mailto:#{email}" || target&.start_with?("https://")
  abort "invalid target #{target.inspect}" unless target&.start_with?("/")
  file = "_site" + target.split(/[?#]/).first
  file += "index.html" if file.end_with?("/")
  abort "#{target} has no local destination" unless File.file?(file)
end

{ "/" => "/", "/photography/" => "/photography/", "/technical/gmf-studio/" => "/technical/",
  "/education/" => "/education/", "/human-design/" => "/explore/" }.each do |path, active|
  abort "wrong active link on #{path}" unless hrefs(page(path), "#primary-navigation a[aria-current]") == [active]
end
puts "navigation menu=#{menu.size} overview=#{overview.size} footer=#{footer.size} targets=#{targets.size} OK"

accounts = social.select { |s| s["homepage"] }.map { |s| s.fetch("url") }
identities = profiles(home)
abort "homepage identities" unless identities.map { |entity| entity["@type"] }.sort == %w[Organization Person]
identities.each do |entity|
  abort "homepage profile" unless entity["email"] == email && entity["sameAs"] == accounts
end
icons = social.select { |s| s["icon"] }.map { |s| s.fetch("url") }
abort "footer profiles" unless hrefs(home, "#footer .social-links a") == icons
%w[/story/ /story/classic/].each do |path|
  abort "profile on #{path}" unless profiles(page(path)).map { |e| e["sameAs"] } == [social.map { |s| s.fetch("url") }]
end
%w[/human-design/ /human-design/relationship/ /tarot/draw/ /numerology/ /iching/].each do |path|
  meta = page(path).css('meta[name="site-contact"]')
  abort "missing contact on #{path}" unless meta.one? && meta.first["content"] == email
end
llms = File.read("_site/llms.txt")
abort "llms.txt" unless llms.start_with?("# ") && llms.include?(email) && !llms.include?("{{")
puts "social profiles, structured data, tool mail and llms.txt OK"

# 直接比對原稿。只比列表與文章會漏掉兩者一起跨日的情況。
articles = 0
column = []
Dir["_posts/*.{md,html}"].each do |source|
  header = File.read(source, encoding: "bom|utf-8").split(/^---[ \t]*\r?$/, 3).fetch(1)
  post = YAML.safe_load(header, permitted_classes: [Date, Time], aliases: true)
  next if post["published"] == false

  categories = post.fetch("categories")
  slug = post["slug"] || File.basename(source, ".*")[11..]
  path = post["permalink"] || "/#{categories.join("/")}/#{slug}/"
  original = post.fetch("date")
  # 只有日期的文章按台北午夜發布。有明確時區的時間戳則保留原始時刻。
  stamp = original.is_a?(Time) ? original.getlocal("+08:00") : Time.iso8601("#{original}T00:00:00+08:00")
  date = stamp.to_date.iso8601
  doc = page(path)
  byline = post["layout"] == "post" ? ".photo-post .section-title p" : ".article-meta"
  abort "article date on #{path}" unless doc.at_css(byline)&.text&.strip&.start_with?(date)
  og = doc.at_css('meta[property="article:published_time"]')
  abort "article:published_time on #{path}" unless og && og["content"] == stamp.iso8601
  published = structured_data(doc).filter_map { |item| item["datePublished"] }
  abort "datePublished on #{path}" unless published == [stamp.iso8601]
  column << [stamp, source, path] if categories.include?("technical")
  articles += 1
end

# Jekyll 先按時間、再按原稿路徑由大到小排序。相同時刻發表的文章也要順序一致。
expected_cards = column.sort.reverse.map do |stamp, _, path|
  [path, stamp.to_date.iso8601, stamp.to_date.iso8601]
end
listing = page("/technical/articles/")
cards = listing.css("#ca-l li").map do |item|
  time = item.at_css("time")
  [item.at_css("h3 a")["href"], time["datetime"], time.text]
end
abort "article card count: #{cards.size} vs #{column.size}" if cards.empty? || cards.size != column.size
cards.zip(expected_cards).each_with_index do |(actual, expected), i|
  abort "article card #{i + 1}: #{actual.inspect} vs #{expected.inspect}" unless actual == expected
end
abort "newest article" unless hrefs(listing, "a.cl__new") == [cards.first.first]
latest = page("/technical/").css("ul.sm li a").map { |a| [a["href"], a.at_css("small").text] }
abort "latest articles on /technical/" unless latest == cards.take(6).map { |card| card.take(2) }
puts "publication dates posts=#{articles} technical_cards=#{cards.size} latest=#{latest.size} OK"

survey_pages = %w[/technical/ /technical/articles/ /technical/agentic-engineering/
                  /technical/ai-agent-consulting/ /technical/web3-consulting/ /enterprise/ /contact/ /press/]
versions = survey_pages.map do |path|
  styles = hrefs(page(path), 'link[rel="stylesheet"]')
  shared = styles.select { |url| url.start_with?("/assets/css/survey.css?v=") }
  abort "missing or duplicate survey stylesheet on #{path}" unless shared.one?
  extra = styles.find { |url| url.match?(%r{/assets/css/(column|press)\.css}) }
  abort "stylesheet order on #{path}" if extra && styles.index(extra) < styles.index(shared.first)
  shared.first
end
abort "inconsistent survey stylesheet" unless versions.uniq.one?
puts "shared stylesheet pages=#{versions.size} OK"

contact = page("/contact/")
options = contact.css("#cf-topic option")
abort "default contact topic" unless contact.css("#cf-topic option[selected]").map { |o| o["value"] } == ["general"]
abort "contact options" unless options.map { |o| o["value"] } == topics.map { |t| t.fetch("id") }
options.zip(topics).each do |option, topic|
  abort "contact label" unless option.text == topic.fetch("label")
  %w[title lead hint pic].each do |key|
    abort "#{topic['id']} #{key}" unless option["data-#{key}"] == topic[key].to_s
  end
  abort "safety note" unless (option["data-hide-safety"] == "true") == !!topic["hide_safety_note"]
end
abort "Forminit ID" unless contact.css("script").any? { |s| s.text.include?("var FORM_ID = #{config.fetch('forminit_id').to_json};") }
abort "report form ID" unless page("/human-design/").at_css("#hd-report-form")["data-form-id"] == config.fetch("forminit_id")

# Check footer mail and service codes in compiled pages, including Liquid-generated CTAs.
services = topics.map { |t| t.fetch("id") }
files = Dir["_site/**/*.html"]
count = 0
files.each do |file|
  next if file.start_with?("_site/nft/")
  html = File.binread(file)
  if html.include?('id="primary-navigation"')
    abort "missing GA on #{file}" unless html.include?("gtag/js?id=#{config.fetch('ga_measurement_id')}")
    abort "missing footer mail on #{file}" unless html.include?(%Q(href="mailto:#{email}"))
  end
  html.scan(%r{<a\b[^>]*\bhref=["'](/contact/\?[^"']+)["']}i).each do |match|
    query = CGI.unescapeHTML(match.first.split("?", 2).last)
    topic = URI.decode_www_form(query).to_h["service"]
    next unless topic
    abort "#{file}: unknown contact topic #{topic}" unless services.include?(topic)
    count += 1
  end
end
abort "no contact links found" if count.zero?
puts "html=#{files.size} contact_topics=#{options.size} contact_links=#{count} OK"
