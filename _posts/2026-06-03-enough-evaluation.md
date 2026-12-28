---
title: "Which AI Test Would You Pay For?"
author: neel-marripalapu
description: "You have $100 to find out whether it’s worth paying a second AI to check the first one’s homework. The people selling the test results charge $100 per subject, and you need an answer for two."
tags:
- claim-id
- methods-note
related:
  label: From the same study
  post: saved-predictions
---

<section class="mlnote">
<div class="copy"><p>So you’ve built a homework help site and found a model that does a decent job on most of the questions students send in. You can pay a little extra to have a better model try the ones it misses. Before signing up you’d want to know how often the two models get stuck on the same problem.</p>
<p>For each of two tests you know the scores (80 out of 100 for your usual model, 92 for the backup). For $100 you can buy both answer sheets for <em>one</em> test. Line those up by question number and you can count how many mistakes the backup fixes.</p>
<p>Say test A covers short arithmetic questions and test B covers longer problems that cost more to run. You’ve worked out that the backup is worth paying for if it fixes more than 10 mistakes on A or more than 15 on B. You have $100 left to spend on the answer sheets. Which file would let you make a decision about <em>both</em> subjects?</p>
<section class="exbox " aria-label="Buy one answer set" data-lab="budget" hidden><div class="exlabel">Budget left <b data-v="cash">$100</b></div><div class="exfacts"><div><b>Test A · 80 vs. 92</b> Need more than 10 fixes. <button type="button" data-do="A">Buy A · $100</button><span class="exshow" data-v="A"></span></div><div><b>Test B · 80 vs. 92</b> Need more than 15 fixes. <button type="button" data-do="B">Buy B · $100</button><span class="exshow" data-v="B"></span></div></div><div class="exanswer" aria-live="polite" data-v="msg"></div><div class="exrow"><button type="button" data-do="show">See both results</button><button type="button" data-do="reset">Start over</button></div></section>
<h3>What can you tell from two scores?</h3>
<p>To get from 80 to 92, the backup has to fix at least twelve mistakes, and that’s assuming it keeps all 80 answers your usual model got right. For every answer it loses it has to fix another mistake. Either way, we’re already past the cutoff of ten for A, with the whole $100 still in hand.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>With 100 questions at those percentages</th>
<th style="text-align: right;">Fixes</th>
<th style="text-align: right;">Newly wrong</th>
<th style="text-align: right;">Net gain</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Keep every old success</td>
<td style="text-align: right;">12</td>
<td style="text-align: right;">0</td>
<td style="text-align: right;">12</td>
</tr>
<tr class="even">
<td>Lose five old successes</td>
<td style="text-align: right;">17</td>
<td style="text-align: right;">5</td>
<td style="text-align: right;">12</td>
</tr>
</tbody>
</table></div>
<p>On B, either row would fit the published scores and you’d make a different decision in each case. That’s where the $100 goes. If the seller lets you pay by the question and you know which twenty your model missed, you can get away with buying just those twenty answers.</p>
<h3>How often can we skip a test?</h3>
<p>For the paper, we started with the answers from 30 models and hid some of them. How many would we have to uncover if we were willing to settle for a range? For example, it might be enough to know that the backup fixes between 20% and 30% of the mistakes.</p>
<p>Across the different questions we studied, 145 of 300 trials needed no more answers at all. In the experiment about fixes, though, getting the range down to ten percentage points cost us as much as working out the exact number.</p>
<details class="worked extra"><summary>When a rough estimate saved about half the cost</summary><p>The first four pairs of bars show cases where a rough estimate cost as much as the exact answer. The last pair comes from an experiment with two backups.</p><figure style="max-width:570px"><div class="snap"><img src="{{ '/images/blog/costs.png' | relative_url }}" alt="In four event comparisons the cost ratio is 1.00. For weighted utility the planner’s mean cost is 0.52 times the cost of exact identification." decoding="async"></div><figcaption>Compare the blue and orange bars within each group. Only the last pair shows a saving from accepting a narrow range of answers.<small>Claim-ID · Figure 4, page 6</small></figcaption></figure><p>The last pair of bars is for a setup where a second backup earned a tenth as much credit per fix. Once we knew how often the first backup helped, the second could move the score by at most 0.10. On average we spent 52% of what an exact answer would have cost.</p></details>
<p>When you do get both files, there’s {% assign companion = site.posts | where: 'slug', 'saved-predictions' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}a four-question test{% if companion %}</a>{% endif %} you can use to check that you’re comparing the right rows.</p>
<p class="ref"><em>Paper</em> · <em>What an Evaluation Conclusion Requires: Compiling AI Evaluation Claims into Sufficient Co-Observation Designs</em>, opening example and Figure 4.</p></div>
</section>
