---
title: People
nav:
  order: 3
  tooltip: Members, affiliations and research interests
---

# People

We’re a group of high school and undergraduate students from across the United States who share an interest in machine learning research.

{% comment %}
  each person is a file in /_members (see README). They are grouped below by
  the "role" field; anyone with "group: alum" is listed under Alumni.
{% endcomment %}

{% include section.html %}

## Student organizers

<div class="people-list">
{% include list.html data="members" component="portrait" filter="role == 'organizer' and group != 'alum'" %}
</div>

## Members

<div class="people-list">
{% include list.html data="members" component="portrait" filter="role != 'organizer' and group != 'alum'" %}
</div>

{% assign alumni = site.members | data_filter: "group == 'alum'" %}
{% if alumni.size > 0 %}

## Alumni

<div class="people-list">
{% include list.html data="members" component="portrait" filter="group == 'alum'" %}
</div>

{% endif %}
