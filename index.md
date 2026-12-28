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

<figure class="home-gallery">
  <div class="home-gallery-images">
    <a href="{{ '/images/icml/group.jpg' | relative_url }}" aria-label="View the ICML group photo full size">
      <img src="{{ '/images/icml/group.jpg' | relative_url }}" alt="Three group members standing at the ICML 2026 sign in Seoul">
    </a>
    <a href="{{ '/images/icml/venue.jpg' | relative_url }}" aria-label="View the ICML venue photo full size">
      <img src="{{ '/images/icml/venue.jpg' | relative_url }}" alt="Attendees gathered beneath the ICML posters and talks schedule" loading="lazy">
    </a>
    <a href="{{ '/images/icml/poster.jpg' | relative_url }}" aria-label="View the ProofGate poster photo full size">
      <img src="{{ '/images/icml/poster.jpg' | relative_url }}" alt="ProofGate research poster displayed at ICML 2026" loading="lazy">
    </a>
  </div>
  <figcaption>At ICML 2026 in Seoul · <a href="{{ '/2026/07/14/icml-in-seoul.html' | relative_url }}">Read about the workshop →</a></figcaption>
</figure>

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
