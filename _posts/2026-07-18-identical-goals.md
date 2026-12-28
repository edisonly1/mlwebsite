---
title: "Two Identical Windows in Lean"
author: andrew-kim
description: "Lean printed the same 206 bytes of text in two windows. We could tell the proofs apart by asking Lean to simplify each one a little further."
tags:
- independent-notes
- lean-walkthrough
related:
  label: Related note
  post: proof-search
---

<section class="mlnote">
<div class="copy"><p>A proof search program that saves a copy of the text in Lean’s window has a problem. It doesn’t know the difference between the first line of math here and the second. As far as the text goes, the two are identical, right down to the last space, and yet Lean can simplify one of them further.</p>
<p>If you haven’t used Lean before, the goal tells you what you have left to prove. We’ll need two commands, <code>intro h</code> to give an assumption the name <code>h</code>, and <code>simp</code> to simplify the goal using rules Lean already knows.</p>
<p>In the top row we name the assumption before simplifying, and in the bottom row we run the same commands in reverse order. The last column shows what happens when we try <code>simp</code> one more time.</p>
<figure style="max-width:700px"><div class="snap"><img src="{{ '/images/blog/leanpaths.svg' | relative_url }}" alt="Introducing h and simplifying in different orders produces identical text. Applying simp again fails on the upper path and succeeds on the lower one." decoding="async"></div><figcaption>Read across each row. Both windows show the same 206 bytes of text before the last command.<small>Example adapted from <a href="https://aclanthology.org/2026.mathnlp-main.18/">Yang et al., table 1</a>.</small></figcaption></figure>
<p>It’s the bottom row that makes progress. You can compare all 206 bytes of the two displayed goals without finding a single character to explain why.</p>
<p>Take the little arrow in <code>↑x</code>. It tells you Lean has converted <code>x</code> from one kind of number to another. There are two ways of writing that conversion internally, and Lean prints the same arrow for both. When <code>simp</code> checks whether it changed anything, it compares the internal expressions. A step can change one into the other without changing a single character on the screen.</p>
<p>A program searching for a proof might make a note after the first window that it’s already tried <code>simp</code> on this goal. You can see in {% assign companion = site.posts | where: 'slug', 'proof-search' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}a few lines of Python{% if companion %}</a>{% endif %} what happens when it consults that note on reaching the second window.</p></div>
</section>
