---
title: "Asking the Older Model for a Second Opinion"
author: akshaj-agadi
description: "Of the 69 science questions Claude 2.0 got wrong, its successor got eight right, a long way from the 60 you might expect from a model that scored 87% on the test."
tags:
- claim-id
- worked-example
related:
  label: From the same study
  post: enough-evaluation
---

<section class="mlnote">
<div class="copy"><p>Claude 2.1 gets 87.2% of the science questions on OpenBookQA right. If you sent it 69 of them, how many would you expect it to get right? The answer depends on how you came by those 69, so let’s take a look at the ones Claude 2.0 missed.</p>
<p>Both sets of answers were public, so we could work out exactly how many mistakes the second model would catch without sending it a single new question.</p>
<p>If we’d drawn 69 questions at random, we could multiply 69 by 0.872 and expect Claude 2.1 to get about 60 right.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>Which questions did we send?</th>
<th style="text-align: right;">Correct</th>
<th style="text-align: right;">Accuracy</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>All of them</td>
<td style="text-align: right;">436 / 500</td>
<td style="text-align: right;">87.2%</td>
</tr>
<tr class="even">
<td>Ones the old version got right</td>
<td style="text-align: right;">428 / 431</td>
<td style="text-align: right;">99.3%</td>
</tr>
<tr class="odd">
<td>Ones the old version missed</td>
<td style="text-align: right;">8 / 69</td>
<td style="text-align: right;">11.6%</td>
</tr>
</tbody>
</table></div>
<p>In practice, we got <em>eight</em>. We’d selected our 69 questions by giving a close relative of the model a first pass at the test and throwing out everything it could answer.</p>
<figure style="max-width:690px"><div class="snap"><img src="{{ '/images/blog/backup.svg' | relative_url }}" alt="Using Claude 2.1’s overall accuracy implies about 60 fixes. Among the 69 questions missed by Claude 2.0 it actually fixed eight." decoding="async"></div><figcaption>Each row of the comparison represents the same 69 misses. The upper estimate applies Claude 2.1’s overall accuracy to this unusually difficult subset. The lower count comes from matching individual answers.<small>Claim-ID · HELM Lite example, page 5. Dots show counts in groups for readability.</small></figcaption></figure>
<p>In thousands of comparisons, the same shortcut usually made the backup look better than it was. Using its overall score assumes that knowing the first model got a question wrong tells us nothing about how the second one will do.</p>
<p>Since we had both answer sheets, we could turn the whole thing around and ask the older model for a second opinion. Claude 2.0 knew the answers to three questions that stumped 2.1.</p>
<p>Whichever way round we do this, we end up at 439 (431 + 8 going one way and 436 + 3 going the other). The same 61 questions stump both models.</p>
<details class="worked extra"><summary>Why both orders give 439</summary><p>Both calculations leave out the same 61 questions. Here’s how to get the two totals from the counts in the table.</p><pre class="python"><code># Published joint counts used in the article, no new model calls.
# Keys say whether 2.0 and 2.1 were correct on the same question.
pairs = {(True, True): 428, (True, False): 3,
         (False, True): 8, (False, False): 61}
for first in (0, 1):
    sent = sum(n for flags, n in pairs.items() if not flags[first])
    fixed = sum(n for flags, n in pairs.items() if not flags[first] and flags[1-first])
    print('2.' + str(first), 'first:', sent, 'sent,', fixed, 'fixed,',
          sum(pairs.values()) - sent + fixed, 'right in total')</code></pre><small style="display:block;margin-top:1em;color:#526578;font:13px system-ui">Calculation from the published counts</small></details>
<p>If you try this on your homework there’s one detail you’ll have to work out for yourself. We had the answer key handy, so we knew when to ask for a second opinion and, more to the point, when to take it.</p>
<p><small>Related experiments · {% assign companion = site.posts | where: 'slug', 'two-accuracies' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}Reconstruct the two answer sheets{% if companion %}</a>{% endif %} or {% assign companion = site.posts | where: 'slug', 'enough-evaluation' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}choose which answers to buy{% if companion %}</a>{% endif %}.</small></p>
<p class="ref"><em>Paper</em> · <em>What an Evaluation Conclusion Requires: Compiling AI Evaluation Claims into Sufficient Co-Observation Designs</em>.</p></div>
</section>
