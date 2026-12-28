---
title: Research
---

# Research

{% comment %}
  Publications: add papers to /_data/sources.yaml (see README). The cite
  process turns them into /_data/citations.yaml, which is listed below.
  "type: conference" or "type: workshop" picks the section; papers keep the
  order of sources.yaml. A section with no papers is hidden.
  Projects: a "Projects" section appears below automatically once
  /_data/projects.yaml has at least one entry.
{% endcomment %}

{% assign emptyarray = "" | split: "," %}
{% assign papers = site.data.citations | default: emptyarray %}
{% assign conference_papers = papers | where: "type", "conference" %}
{% assign workshop_papers = papers | where: "type", "workshop" %}
{% assign other_papers = papers | where_exp: "p", "p.type != 'conference' and p.type != 'workshop'" %}

{% comment %} when opened with ?search=name, says how many papers match {% endcomment %}
{% include search-info.html %}

{% if conference_papers.size > 0 %}
<div class="publication-group" markdown="1">
## Conference Papers

{% for paper in conference_papers %}
{% include publication.html paper=paper %}
{% endfor %}
</div>
{% endif %}

{% if workshop_papers.size > 0 %}
<div class="publication-group" markdown="1">
## Workshop Papers

{% for paper in workshop_papers %}
{% include publication.html paper=paper %}
{% endfor %}
</div>
{% endif %}

{% if other_papers.size > 0 %}
<div class="publication-group" markdown="1">
## Other Papers

{% for paper in other_papers %}
{% include publication.html paper=paper %}
{% endfor %}
</div>
{% endif %}

{% if papers.size == 0 %}
No publications yet.
{% endif %}

{% assign projects = site.data.projects | default: emptyarray %}
{% if projects.size > 0 %}

{% include section.html %}

## Projects

{% include list.html data="projects" component="project" %}

{% endif %}
