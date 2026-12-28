---
title: "Six Ways to Ask About Mercury"
author: edison-yang
description: "We can give a model the same astronomy question six times, get B every time and still have it pick three different planets."
tags:
- independent-notes
- evaluation-puzzle
related:
  label: Related note
  post: two-accuracies
---

<section class="mlnote">
<div class="copy"><p>If the model predicted B six times but only two of the Bs were right, I’d want to know what the six questions were. Here we’ve asked “Which planet is closest to the Sun?” six times, changing the order of the answers as we go.</p>
<p>Let’s say we asked which planet is closest to the Sun and put Mercury, Venus and Earth in all six possible orders. That puts Mercury in slot B twice, so two of those six Bs are correct. Had the model picked Mercury every time, we’d have seen two As, two Bs and two Cs.</p>
<figure style="max-width:650px"><div class="snap"><img src="{{ '/images/blog/mercury.svg' | relative_url }}" alt="Mercury is the correct answer in all six orders. Always choosing the middle slot is correct twice." decoding="async"></div><figcaption>The outline marks column B. Mercury appears in each of the three columns twice.<small>All six orders of a three-choice question</small></figcaption></figure>
<p><a href="https://arxiv.org/abs/2308.11483">Pezeshkpour and Hruschka</a> found that a language model’s score can depend on the order of the options. What’s a little harder to spot is how often its answers change when the score stays put.</p>
<p>To compare the answers, we first have to undo the shuffle. If Mercury moves from A to C and the model follows it, that counts as the same answer. In the next table A, B and C refer to the options in their <em>original</em> order, with the correct one listed first.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>Question</th>
<th>Original</th>
<th>Shuffled</th>
<th>What happened</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>1</td>
<td>A · correct</td>
<td>A · correct</td>
<td>Stayed right</td>
</tr>
<tr class="even">
<td>2</td>
<td>B · first wrong answer</td>
<td>A · correct</td>
<td>Fixed an error</td>
</tr>
<tr class="odd">
<td>3</td>
<td>A · correct</td>
<td>B · first wrong answer</td>
<td>Lost a point</td>
</tr>
<tr class="even">
<td>4</td>
<td>B · first wrong answer</td>
<td>C · second wrong answer</td>
<td>Changed to another wrong answer</td>
</tr>
</tbody>
</table></div>
<p>The first thing to notice is that the fix on question 2 and the new mistake on question 3 cancel out, leaving the score at two out of four. Then there’s question 4, where the model changed its mind in much the same way as someone going from Venus to Earth. Both answers get a cross.</p>
<p>Before blaming the shuffle for all three changes, it’s worth running the test a few more times with the options in their original order to see how often the model changes its mind anyway.</p>
<p>There’s a good reason to leave “all of the above” off this particular test. Move it up a line and you’ve changed what it means.</p>
<p class="ref"><em>Reading</em> · <a href="https://arxiv.org/abs/2308.11483">Large Language Models Sensitivity to the Order of Options in Multiple-Choice Questions</a>.</p></div>
</section>
