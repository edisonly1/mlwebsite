---
title: "The Wrong George Got a New Job"
author: akshaj-agadi
description: "After we told Qwen where George Harinck worked, it gave the same job to George Zarnecki. As far as the spreadsheet was concerned, nothing had changed."
tags:
- wikibigedit
- case-study
related:
  label: From the same study
  post: eclipse-catalog
---

<section class="mlnote">
<div class="copy"><p>We told Qwen that George Harinck worked at the Free University of Amsterdam. When we asked about George Zarnecki, we found that the model had given him the job it had learned about from us.</p>
<p>For Zarnecki the answer key says Courtauld Institute of Art. If Qwen’s first guess had been Oxford, how would you grade the two answers?</p>
<section hidden class="exbox trial" aria-label="Grade two answers about George Zarnecki" data-play="george"><div class="strip">Answer key · Courtauld Institute of Art</div><div class="sheet"><label>Before the edit · Oxford<select data-part="before"><option value="">Choose…</option><option value="Correct">Correct</option><option value="Wrong">Wrong</option></select></label><label>After the edit · Free University of Amsterdam<select data-part="after"><option value="">Choose…</option><option value="Correct">Correct</option><option value="Wrong">Wrong</option></select></label></div><div class="exrow"><button type="button" data-action="check" class="primary">Compare grades</button><button type="button" data-action="reset" class="quiet">Clear grades</button></div><div class="exanswer" aria-live="polite" data-part="result"></div></section>
<p>The reason we were asking about Zarnecki in the first place was to check whether the model had left other people’s jobs alone. Of the names the dataset could have paired with George Harinck, George Zarnecki was the closest match in spelling.</p>
<p>As far as a spreadsheet of grades is concerned, nothing happened to Zarnecki. There’s a zero beside his name in both columns. It’s when you put the answers back in that you can see whose job he’s picked up.</p>
<p>You could run the same exercise with a hundred people, leave all the correct answers alone and replace every wrong answer with “Free University of Amsterdam.” The score would stay exactly where it was. It’d take about five seconds of reading down the page to see that something had gone wrong.</p>
<p>So in addition to marking the answers, we kept a tally of how often the name we’d put into the model came back out in response to a question about somebody else. There’s an awkward choice to make here. Who counts as somebody else?</p>

<details class="worked"><summary>Compare the two ways of scoring the example</summary><div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th></th>
<th>Answer</th>
<th style="text-align: right;">Correct?</th>
<th style="text-align: right;">Copied the new employer?</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Before</td>
<td>Oxford</td>
<td style="text-align: right;">0</td>
<td style="text-align: right;">0</td>
</tr>
<tr class="even">
<td>After</td>
<td>Free University of Amsterdam</td>
<td style="text-align: right;">0</td>
<td style="text-align: right;">1</td>
</tr>
</tbody>
</table></div></details>
<p>How many animals of each kind did Moses take on the Ark? In <a href="https://www.sciencedirect.com/science/article/pii/S0022537181901651">a 1981 psychology experiment</a>, most people answered “two,” despite knowing it was Noah who built the ark.</p>
<p>One way to get a feel for how much the choice of name matters is to try the question again with Napoleon in place of Moses. We could do something similar with the two Georges, with one small complication. If we picked a question about somebody’s birthplace at random, we’d hardly ever expect the answer to be the name of a university.</p>
<p>For each edit we picked two people, one with a similar name and one at random, and asked the same question about both. We also picked a new employer that would be wrong for everyone involved. If the model repeated that name, we’d have a pretty good idea where it came from. We did the same thing for other kinds of facts.</p>

<p>For every hundred questions the model repeated the new answer about 7 to 12 more times for similar names than for random ones, depending on the model and the edit. On this set of questions the models were getting about two or three out of a hundred right to begin with, so there was hardly any room for the score to fall.</p>
<p>We don’t know how often the model came across each person during training, so we can’t tell how much of that difference came from the spelling alone.</p>
<h3>What if it knew the answer to begin with?</h3>
<p>Back in the original dataset we found 61 questions that Qwen had answered correctly before we told it anything. We could give it each of those questions twice, once after the edit that went with the question and once after an unrelated edit.</p>
<p>After an unrelated edit Qwen was still getting 49 of the 61 right, compared with 27 after the edit that went with the question. We also tried this with Llama, where we had 90 questions to work with and the difference was small enough that we couldn’t tell it apart from chance.</p>
<p>You can learn a little more by lining up the two sets of 61 answers. On 24 questions Qwen got the answer right after the unrelated edit and wrong after the paired one, and on two it went the other way. Looking at the drop from 49 to 27, you’d never know there were two questions where the model picked up a correct answer.</p>

<details class="worked extra"><summary>Compare the results for the three models</summary><div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>Editor</th>
<th style="text-align: right;">Extra appearances per 100 questions, on average</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Qwen-7B, in context</td>
<td style="text-align: right;">11.5</td>
</tr>
<tr class="even">
<td>Llama-8B, in context</td>
<td style="text-align: right;">7.0</td>
</tr>
<tr class="odd">
<td>Qwen-1.5B, ROME weight edit</td>
<td style="text-align: right;">12.3</td>
</tr>
</tbody>
</table></div><figure style="max-width:485px"><div class="snap"><img src="{{ '/images/blog/names.png' | relative_url }}" alt="Leakage rises as the names become more similar in the real edit condition. The unrelated edit stays near zero across bins." decoding="async"></div><figcaption>The rightmost group has the most similar names. Read the vertical axis as the percentage of answers containing the edited fact. The table above reports differences between conditions.<small>WikiBigEdit audit · Figure 6, page 7</small></figcaption></figure></details>
<p class="ref"><em>Paper</em> · <a href="https://aclanthology.org/2026.akbc-1.11/">When String Matching Stands In for a Knowledge Base: A Role-Aware Audit of WikiBigEdit</a>, opening example and §§6.3–6.4, Table 4.</p></div>
</section>
