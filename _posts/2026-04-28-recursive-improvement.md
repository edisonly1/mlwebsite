---
title: "An AI That Edits Its Own Instructions"
author: edison-yang
description: "I went looking for the part of the code that tells a coding assistant which tests it failed. The trail ended at a function that takes the name of the results folder and never uses it."
tags:
- coding-agents
- thought-experiment
related:
  label: From the same study
  post: comparing-editors
---

<section class="mlnote">
<div class="copy"><p>If a test fails, the coding assistant can look up what its program printed alongside what it should have printed. There’s a folder full of these comparisons, and the function that writes the assistant’s instructions takes the name of that folder as an argument.</p>
<p>Try following the folder name through the function linked below. By the time you get to the message the assistant actually reads, it’s disappeared.</p>
<p>In the version described in the Hyperagents paper the program goes as far as opening the results and including a summary in the message. Here’s what comes out of the two versions.</p>
<div class="excompare"><div><b>Original · meta_agent.py</b><q>Modify any part of the codebase at <code>`{repo_path}`</code>.</q><a href="https://github.com/facebookresearch/HyperAgents/blob/main/meta_agent.py">Read the function</a></div><div><b>Hyperagents</b><q>Your goal is to analyze the codebase and evaluation results to identify weaknesses and opportunities for improvement.</q><a href="https://arxiv.org/html/2603.19461v1">Read Appendix E.3.1</a></div></div>
<h3>What did the assistant learn to do?</h3>
<p>For example, imagine the assistant is working on a scheduling app that merges back-to-back classes into one booking. Once it’s made a change to the app, we can book the room again and see if we get two reservations.</p>
<p>A more interesting place to make the change is in the assistant’s own instructions. Add “read the test report first” there and the next time the assistant goes to work, possibly on a program that sorts names, it’ll still have the advice.</p>
<figure style="max-width:680px"><div class="snap"><img src="{{ '/images/blog/improver.svg' | relative_url }}" alt="The task program, its editor and a later revision of that editor are distinct objects in the thought experiment." decoding="async"></div><figcaption>A test of the interval program can settle the first row. For the last one we’d need to give the revised editor its own chance to make an edit.<small>Thought experiment · Three possible targets of an edit</small></figcaption></figure>
<p>Another pair of bookings will tell us whether the scheduling fix worked, and we can {% assign companion = site.posts | where: 'slug', 'comparing-editors' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}test the advice about reading the report{% if companion %}</a>{% endif %} on a collection of other programs. Neither test tells us how good the assistant has become at writing instructions of its own.</p>
<p>One way to find out is to take the advice out and see who puts it back. In {% assign companion = site.posts | where: 'slug', 'better-at-improving' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}our experiment with two editors{% if companion %}</a>{% endif %}, each got a fresh copy of the same one-line file.</p>
<p class="ref"><em>Reading</em> · <a href="https://arxiv.org/abs/2603.19461">Hyperagents</a> and <a href="https://arxiv.org/abs/2505.22954">Darwin Gödel Machine</a>.</p>
<p class="ref"><em>Paper</em> · <em>Better at Improving? Separating Inheritance from Further Improvement in Coding Agents</em>.</p></div>
</section>
