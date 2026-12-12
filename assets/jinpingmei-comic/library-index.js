---
layout: null
sitemap: false
---
// Imported only on demand. Collect the same published scripts the reader uses
// in module scope, without adding any chapters to the browser's global object.
const window = {};
{% for chapter in site.data.jinpingmei_comic.chapters %}
  {% capture script %}ch{{ chapter.number }}/book.js{% endcapture %}
  {% include_relative {{ script }} %}
{% endfor %}
export default window.comicChapters;
