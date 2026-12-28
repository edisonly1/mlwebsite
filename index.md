---
title: Home
nav:
  order: 0
  tooltip: Home
---

{% comment %}
  Home page. The group name in the header and the email address in
  "Get involved" come from /_config.yaml.
  The other sections fill themselves in from:
    Recent news        -> /_data/news.yaml
    Latest blog posts  -> /_posts
{% endcomment %}

## About us

We’re an independent research group of high school and undergraduate students interested in understanding how artificial intelligence works. Through collaborative research projects, paper discussions and open-source development, we learn to formulate research questions, design experiments and communicate our findings.

{% include section.html %}

## Recent news

{% include news.html limit=5 %}

{% include section.html %}

## Latest blog posts

{% include latest-posts.html limit=3 %}

[All posts →]({{ 'blog/' | relative_url }})

{% include section.html %}

## Get involved

We welcome high school and undergraduate students interested in machine learning research, regardless of prior research experience. To get involved, email us at [{{ site.links.email }}](mailto:{{ site.links.email }}) with a brief introduction and your research interests.

<div class="home-links">
{% include button.html link="join/" text="How to join" icon="fa-solid fa-arrow-right" flip=true %}
</div>
