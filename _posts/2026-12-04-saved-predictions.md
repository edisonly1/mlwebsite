---
title: "How a Four-Row File Can Fool a Leaderboard"
author: akshaj-agadi
description: "We tried all 24 ways of sorting a four-row file and found eight that gave the right number of fixes while giving question 4 credit for a fix to question 2."
tags:
- claim-id
- data-notebook
related:
  label: From the same study
  post: two-accuracies
---

<section class="mlnote">
<div class="copy"><p>There are 24 ways to arrange four rows in a file. In eight of them the leaderboard gives a model credit for fixing question 4, which it got wrong, and still gets the total number of fixes right. You can avoid this by matching the answers by question number before you start handing out credit.</p>
<p>If the old answer sheet lists the questions in order and the new one starts with question 3, a program that compares answers a row at a time will be comparing the wrong two questions before it gets past the first line.</p>
<p>In the original files the old model got q1 and q3 right and the new one got q1 and q2 right. An obvious test for the leaderboard would be to check that both models scored two out of four and the newer one fixed one mistake. Try it with the rows in a few different orders.</p>
<figure style="max-width:650px"><div class="snap"><img src="{{ '/images/blog/join.svg' | relative_url }}" alt="q2 is fixed, q3 is lost, and q1 and q4 do not change. Both files score two of four." decoding="async"></div><figcaption>Follow the green line to q2, where the answer improved, and the orange line to q3, where it got worse.<small>Four questions, two answer sheets</small></figcaption></figure>
<p>Take a look at the last row after clicking “Show the q4 error.” On the left you’ve got a wrong answer to q4 and on the right a correct answer to q2. Matching by row gives q4 the credit for q2’s fix.</p>
<section class="exbox " aria-label="Reorder the new file" data-lab="shuffle" hidden><div class="exhead">Reorder the new file</div><label class="exlabel">File order <b data-v="order"></b><input type="range" min="1" max="24" step="1" value="13" data-in="order"></label><div class="expairs"><b>Old file</b><b>New file</b><b>By row</b><span>q1 · 1</span><span data-v="new1"></span><span data-v="flag1"></span><span>q2 · 0</span><span data-v="new2"></span><span data-v="flag2"></span><span>q3 · 1</span><span data-v="new3"></span><span data-v="flag3"></span><span>q4 · 0</span><span data-v="new4"></span><span data-v="flag4"></span></div><div class="exsmall">1 means correct, 0 means wrong.</div><div class="exanswer" aria-live="polite" data-v="msg"></div><div class="exrow"><button type="button" data-do="sort">Sort by ID</button><button type="button" data-do="wrong">Show the q4 error</button><button type="button" data-do="reset">Original order</button></div></section>
<p>With four rows we can afford to try all 24 orders. In eight of them we got exactly one fix, as expected, and the program credited it to q4. A test that checked the number of fixes would have passed all eight.</p>
<p>For {% assign companion = site.posts | where: 'slug', 'two-accuracies' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}the science test in our paper{% if companion %}</a>{% endif %} we matched answers by question number. In this example that means looking up q4 in both files, wherever it happens to be. One useful test is to shuffle one file and check that the list of fixed question numbers stays the same.</p>
<details class="worked"><summary>Count the times q4 gets credit for q2 in Python</summary><p>The first count is how often matching by row reports a single fix. The next two show which question it claims was fixed. The last check matches by ID in every ordering.</p><pre class="python"><code>from itertools import permutations

old = [("q1", 1), ("q2", 0), ("q3", 1), ("q4", 0)]
new = [("q3", 0), ("q1", 1), ("q4", 0), ("q2", 1)]
credit = []

for rows in permutations(new):
    fixed = [q for (q, a), (_, b) in zip(old, rows) if not a and b]
    if len(fixed) == 1:
        credit.append(fixed[0])
    by_id = dict(rows)
    assert [q for q, a in old if not a and by_id[q]] == ["q2"]

print(len(credit), credit.count("q2"), credit.count("q4"))</code></pre><p><strong>Output</strong></p><pre><code>16 8 8</code></pre></details>
<details class="worked extra"><summary>How to match answers by question number in Python</summary><pre class="python"><code>old = [("q1", 1), ("q2", 0), ("q3", 1), ("q4", 0)]
new = [("q3", 0), ("q1", 1), ("q4", 0), ("q2", 1)]</code></pre><p>Here’s the version that matches questions by ID. The first two lines after the conversion check whether we lost any rows and whether both files cover the same questions.</p><pre class="python"><code>a, b = dict(old), dict(new)
assert len(a) == len(old) and len(b) == len(new)
assert a.keys() == b.keys()
fixes = sum(a[q] == 0 and b[q] == 1 for q in a)</code></pre><p>A Python dictionary keeps the last value it sees for a repeated key, so the first check catches duplicate IDs and the second catches missing questions. Use explicit exceptions if these checks need to run even when Python’s assertions are disabled.</p></details>
<p class="ref"><em>Paper</em> · <em>What an Evaluation Conclusion Requires: Compiling AI Evaluation Claims into Sufficient Co-Observation Designs</em>.</p></div>
</section>
