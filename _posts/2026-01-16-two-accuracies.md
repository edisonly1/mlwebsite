---
title: "How Many Mistakes Can a Higher Test Score Hide?"
author: akshaj-agadi
description: "Claude picked up five points on a 500-question science test. Going by the scores alone, it could have missed as many as 64 questions it used to get right."
tags:
- claim-id
- reader-puzzle
related:
  label: From the same study
  post: shared-mistakes
---

<section class="mlnote">
<div class="copy"><p>Suppose an AI model outperforms another by five questions on a science exam. That’s the margin between two versions of Claude on OpenBookQA, where 2.0 got 431 out of 500 and 2.1 got 436. How many of the 431 questions Claude used to get right could it have missed this time?</p>
<p>It could be as few as zero or as many as 64. You can get to either extreme starting with a copy of the old answer sheet.</p>
<p>Correct five of Claude 2.0’s mistakes and you’re at 436. For every additional mistake you fix, you can now spoil an answer it originally got right and still come out at 436.</p>
<p>How long can you keep trading one fix for one new mistake? The old model missed 69 questions, so after the first five fixes there are 64 left to trade. At the far end of the slider, 69 fixes and 64 new mistakes give the same five-point gain.</p>
<figure class="experiment example paired">
<div class="heading">How many answers could have changed?</div>
<div class="tools"><label for="loss">Newly wrong</label><input type="range" min="0" max="64" id="loss" value="0" step="1"><output id="lost" for="loss">0</output><button type="button" id="matched">Use the paired data</button></div>
<div class="pairscores"><span><b id="sameRight">431</b>Still correct</span><span class="fix"><b id="fixed">5</b>Fixed</span><span class="mistake"><b id="broken">0</b>Newly wrong</span><span><b id="sameWrong">64</b>Still wrong</span></div>
<div id="gain" class="gain" aria-live="polite">5 answers changed. The net gain is 5.</div>
<figcaption>Each setting gives Claude 2.0 a score of 431 and Claude 2.1 a score of 436. Try moving the slider all the way to the right.<small>Possible pairings of 500 answers · “Use the paired data” selects the observed counts.</small></figcaption>
</figure>
<p>Both sets of answers were public, so we matched them by question number. Choose “Use the paired data” above to see where the slider lands.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th></th>
<th style="text-align: right;">Claude 2.1 right</th>
<th style="text-align: right;">Claude 2.1 wrong</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Claude 2.0 right</td>
<td style="text-align: right;">428</td>
<td style="text-align: right;">3</td>
</tr>
<tr class="even">
<td>Claude 2.0 wrong</td>
<td style="text-align: right;">8</td>
<td style="text-align: right;">61</td>
</tr>
</tbody>
</table></div>
<p>Of the eleven questions where the grade changed, eight went from wrong to right and three went the other way. Had we saved time by giving the new model the 69 questions the old one missed, we’d have found all eight fixes and missed every one of the losses.</p>
<p>Giving a second model the questions the first one missed makes sense if you’re looking for a second opinion. Since we had both answer sheets, we {% assign companion = site.posts | where: 'slug', 'shared-mistakes' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}tried it in both directions{% if companion %}</a>{% endif %}. How many mistakes could the older model catch for the newer one?</p>
<p class="ref"><em>Paper</em> · <em>What an Evaluation Conclusion Requires: Compiling AI Evaluation Claims into Sufficient Co-Observation Designs</em>, opening example and p. 5.</p></div>
</section>
