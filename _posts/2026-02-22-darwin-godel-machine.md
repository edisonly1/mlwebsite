---
title: "The Trouble with an AI’s Best Score"
author: edison-yang
description: "You could write a program that forgets everything it’s tried the minute it finishes a job, and a graph of its best score so far could still look like a learning curve."
tags:
- independent-notes
- reading-note
related:
  label: Related note
  post: recursive-improvement
---

<section class="mlnote">
<div class="copy"><p>You could write a program that makes a fresh guess at the same bug every time you run it, and the graph of its best score so far could pass for a respectable learning curve. Each time the program gets lucky the graph goes up, and on all the intervening attempts it gets to keep the credit.</p>
<p>In the <em>Darwin Gödel Machine</em>, a language model proposes changes to computer programs and saves the results in an archive. Later attempts can build on any of those programs, including ones that scored poorly.</p>
<p>For a particularly good example of why it’s worth watching a high scorer at work, take <a href="https://arxiv.org/pdf/1803.03453#page=7">Karl Sims’s simulated creatures</a>. Their score depended on how far they traveled in ten seconds. Some grew tall and rigid enough to cover a respectable distance by falling over, so the researchers started giving them time to settle before starting the clock.</p>
<p>Let’s go back to the coding assistant and try the same scoring rule on an early version of the program. We’ll let it propose fifty fixes, keeping the program itself unchanged for the whole run.</p>
<p>With a 5% chance of success on each independent try, the probability of missing twice is 0.95 × 0.95, and of missing fifty times, 0.95<sup>50</sup>, or about 8%.</p>
<p>So about 92% of the time you’ll find a fix somewhere in the batch. If you had to pick the attempt you were going to keep <em>before</em> seeing the scores, the fiftieth would have the same 5% chance as the first.</p>
<figure style="max-width:690px"><div class="snap"><img src="{{ '/images/blog/attempts.svg' | relative_url }}" alt="Each attempt has probability 0.05. Fourteen attempts give a 51.2 percent chance of at least one success and fifty give 92.3 percent." decoding="async"></div><figcaption>For an unchanged program with a 5% chance of success per independent try, the chance of at least one success passes 50% on try fourteen.</figcaption></figure>
<div class="followup" data-demonstration="9"><p style="font-size:inherit;line-height:inherit">Suppose we take every batch that produced a fix and give the program one more try. In a simulation of 10,000 batches of fifty, 9,235 had at least one success. When each of those 9,235 got one fresh try, 405 succeeded.</p>
<p>The success rate drops from 92.4% to 4.4% when we go from keeping the best of fifty to counting the next try.</p>
<details class="worked extra"><summary>Repeat the simulation</summary><p>Each draw in the simulation represents a fresh attempt at the same problem. If we count the fiftieth try alone, 507 of the 10,000 batches succeed.</p><pre class="python"><code>from random import Random

rng = Random(2026)
N = 10_000
won = repeated = last = 0
for _ in range(N):
    tries = [rng.random() &lt; .05 for _ in range(50)]
    won += any(tries)
    last += tries[-1]
    # One independent retest per batch, counted for winners only.
    retest = rng.random() &lt; .05
    repeated += any(tries) and retest
print('Batches:', N, 'at least one success:', won, 'last try:', last)
print('Passed again:', repeated, 'of', won, f'({repeated/won:.1%})')</code></pre></details></div>
<p>To compare the two programs on one attempt apiece, we could keep every fix they submitted, draw one at random from each pile and try both on the same bug. We could also check {% assign companion = site.posts | where: 'slug', 'recursive-improvement' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}which test results made it into the instructions{% if companion %}</a>{% endif %} each program started with.</p>
<p class="ref"><em>Reading</em> · <a href="https://arxiv.org/abs/2505.22954">Darwin Gödel Machine</a>.</p></div>
</section>
