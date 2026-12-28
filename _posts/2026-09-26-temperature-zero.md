---
title: "Munich, Ulm and the First Reply"
author: neel-marripalapu
description: "We got Munich the first time and Ulm the second, which is awkward when you’re trying to establish what a model knows before you change anything."
tags:
- wikibigedit
- reproducibility-note
related:
  label: From the same study
  post: wrong-george
---

<section class="mlnote">
<div class="copy"><p>We were asking a language model a few questions to find out what it knew before we tried changing any of its answers. Normally you can ask a chatbot a question twice with exactly the same wording and get a different answer without thinking much of it. When the first reply was Munich and the second was Ulm, we had a reason to look into it.</p>
<p>You might expect a different answer each time you ask a chatbot a question. What made this odd was that we’d turned the temperature down to zero, asking the software to pick the highest-scoring piece of text at every step. If we’d happened to put our edit between those two calls, we could have given it credit for changing the answer.</p>
<p>Another pair we got was “naturalism” and “naturalist.” If you’re watching the answers appear side by side on two screens you can get right up to the last letter before you have any reason to think the runs are going to disagree.</p>
<p>The first thing to try here is to ask the question a few more times. It’s worth keeping the replies in the order you got them, as you can see from the two rows below.</p>

<h3>Which call changed?</h3>
<p>In each row the answer changes once in five calls. How many changes do you count if you cross out the first reply?</p>
<figure style="max-width:680px"><div class="snap"><img src="{{ '/images/blog/changes.svg' | relative_url }}" alt="The first row changes from A to B after call one and the second after call four." decoding="async"></div><figcaption>The orange marks show where the answer changed.</figcaption></figure>
<p>Crossing out the first reply leaves you with four identical answers in the top row and a change of mind on the last call in the bottom one. Our runs looked like the top row.</p>
<p>Comparing the first two calls we found disagreements 6.7% of the time for Qwen and 3.3% for Llama. From the second call on, we had 120 comparisons for each model, with every pair in agreement.</p>
<p>When our software reads a question it saves some of the arithmetic so it can reuse the work if it sees the same words again. We tracked the discrepancy down to the first trip through <code>llama.cpp</code>, the software running the model. With nothing saved yet, it took a different route through the calculation.</p>
<p>The <a href="https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/">Thinking Machines team</a> ran into a related problem on a server handling requests from several people at once. They asked Qwen about Richard Feynman a thousand times at temperature zero and got 80 different completions, all of which agreed right down to the 102nd piece of text.</p>
<p>By that point the model had got as far as Feynman’s date of birth and the word “in.” Of the thousand replies, 992 went on to say “Queens, New York” and eight said “New York City.” It’s hard to imagine a quiz where you’d give credit for one of those answers and mark the other wrong.</p>
<p>In their case the number of requests the server was working on at once could change the order in which it added up numbers. Once they arranged for the arithmetic to come out the same way regardless of who else was using the server, all thousand replies matched. You can get the same kind of rounding error on a laptop with four numbers.</p>

<div class="followup" data-demonstration="27"><p style="font-size:inherit;line-height:inherit">Give answer A a score of <code>0.1 + 0.6 + 0.2 − 0.9</code> and give B a score of zero. In Python, changing the parentheses changes who wins.</p>
<details class="worked extra"><summary>Add from the left, then from the right</summary><pre class="python"><code># B scores zero.
a, b, c, d = 0.1, 0.6, 0.2, -0.9
left = ((a + b) + c) + d
right = a + (b + (c + d))
for score in (left, right):
    print(score, 'winner:', 'A' if score &gt; 0 else 'B')
assert left &lt; 0 &lt; right</code></pre><p>Adding from the left gives A about −1.11 × 10⁻¹⁶. Starting on the right gives it about +2.78 × 10⁻¹⁷. With B at zero, the first calculation picks B and the second picks A.</p></details></div>
<p>For the rest of our study we asked each question twice and kept the second reply. That gave us a way to check {% assign companion = site.posts | where: 'slug', 'wrong-george' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}where the model thought George Zarnecki worked{% if companion %}</a>{% endif %} before we changed anything about a different George.</p>
<p class="ref"><em>Paper</em> · <a href="https://aclanthology.org/2026.akbc-1.11/">When String Matching Stands In for a Knowledge Base: A Role-Aware Audit of WikiBigEdit</a>.</p></div>
</section>
