---
title: "A Word With a Score of Zero"
author: edison-yang
description: "Dividing zero by eight still gives you zero, so how does the word “chased” go from getting 0.03% of a model’s attention to getting nearly a fifth of it?"
tags:
- independent-notes
- walkthrough
related:
  label: Related note
  post: position-information
---

<section class="mlnote">
<div class="copy"><p>When a language model gets to “it” in “The dog chased the ball until it rolled under the fence,” the obvious words to compare are “dog” and “ball.” If we want to find out what happens when we divide the attention scores by eight, we can get a better view by watching “chased,” whose score stays at zero throughout.</p>
<p>Let’s begin by looking at a single attention head, the part of the model that decides how much weight to give each word. Say it gives “dog” a score of 8, “ball” a 4 and “chased” a 0. To get from a score to a weight, we raise <em>e</em> (about 2.72) to that power and divide by the sum of all three results. This calculation goes by the name of <em>softmax</em>, and since <em>e</em> to the power of zero is 1, “chased” gets a share too.</p>
<section class="exbox weight-lab" aria-label="How much attention goes to each word?" data-lab="weights" hidden><div class="exhead">How much attention goes to each word?</div><label class="exlabel">Gap between scores <b data-v="gap">4</b><input type="range" min="0" max="8" value="4" step="0.25" data-in="gap"></label><div class="exrow"><button type="button" data-do="1" aria-pressed="true">Raw scores</button><button type="button" data-do="8" aria-pressed="false">Divide by 8</button><button type="button" data-do="64" aria-pressed="false">Divide by 64</button></div><div class="exbars"><div class="exbar"><b>dog</b><span class="extrack"><i data-v="bar0"></i></span><span data-v="share0"></span></div><div class="exbar"><b>ball</b><span class="extrack"><i data-v="bar1"></i></span><span data-v="share1"></span></div><div class="exbar"><b>chased</b><span class="extrack"><i data-v="bar2"></i></span><span data-v="share2"></span></div></div><div class="exsmall" data-v="numbers" aria-live="polite"></div><div class="exrow"><button type="button" data-do="reset">Reset scores</button></div></section>
<figure style="max-width:720px"><div class="snap"><img src="{{ '/images/blog/attention.png' | relative_url }}" alt="Raw attention concentrates 98.17 percent on key one. Scaling gives the three keys 50.65, 30.72 and 18.63 percent." decoding="async"></div><figcaption>With the original scores, the third word barely registers. After division by eight it gets almost a fifth of the attention.<small>Three scores with d = 64</small></figcaption></figure>
<p>With the original scores we’re adding up roughly 2,981, 55 and 1. If you’re having trouble finding the bar for “chased,” try working out how much of your screen you’d need for one part in 3,037.</p>
<p>Try “Divide by 8.” The scores going into softmax are now 1, ½ and 0, so we’re adding up 2.72, 1.65 and 1. The last number hasn’t changed, yet it now accounts for nearly a fifth of the total.</p>
<p>Adding 10 to each of the original scores, on the other hand, leaves the bars exactly where they were. All three numbers pick up a factor of <em>e</em> to the tenth power, which cancels when we divide. Try moving the slider that changes the gap between the scores.</p>
<details class="worked extra"><summary>Why the original Transformer divides by 8</summary><div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>What goes into softmax</th>
<th style="text-align: right;">Share for the first word</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>8, 4, 0</td>
<td style="text-align: right;">98.17%</td>
</tr>
<tr class="even">
<td>Divide by 8</td>
<td style="text-align: right;">50.65%</td>
</tr>
<tr class="odd">
<td>Divide by 64</td>
<td style="text-align: right;">35.44%</td>
</tr>
</tbody>
</table></div><p>For each word it can look at, the model computes a score using two lists of 64 numbers. One list is the <em>query</em> for “it” and the other is the <em>key</em> for a word like “dog.” Multiply the first entries together, the second entries together and so on, then add up the 64 products to get the score.</p><p>To turn those scores into shares, a function called <em>softmax</em> raises e to the power of each score and divides by the sum of the results. With the raw scores, “dog” gets <code>exp(8) / exp(4)</code> times as much attention as “ball,” a ratio of about 55 to 1. Dividing both scores by 8 first brings that ratio down to 1.65.</p><p>Footnote 4 of <em>Attention Is All You Need</em> explains where the 8 comes from. If the entries in the two lists are independent random numbers with mean zero and variance one, each product has variance one as well. Adding the 64 products gives us a variance of 64 and a standard deviation of √64, or 8.</p><p>Dividing by 8 brings that standard deviation back to one. If we were to increase the length of each list to 256, we’d divide by 16. This way, making the lists longer doesn’t by itself push the head toward putting nearly all its weight on one word.</p></details>
<p>On page five of <a href="https://aclanthology.org/W19-4828.pdf#page=5">What Does BERT Look At?</a> the authors describe a head that often connects a direct object to its verb. In “the dog chased the ball,” the arrow goes from “ball” to “chased.” What happens if we give it two verbs to choose from, as in “the dog chased the boy who threw the ball”?</p>
<div class="followup" data-demonstration="1"><p style="font-size:inherit;line-height:inherit">Leave the scores at 8, 4 and 0 for a moment. If we added more words with the same score as “ball,” how many 4s would it take to outweigh the 8?</p>
<p>It takes <strong>55 words</strong> with the original scores and <strong>two</strong> when we divide by eight. In the second case “dog” still gets more attention than any other word, but its share drops to 39% as soon as we add one more “ball.”</p>
<details class="worked extra"><summary>Where do 55 and 2 come from?</summary><p>Softmax gives “dog” exp(8 − 4) times the weight of “ball,” about 54.6. Divide the scores by eight and that ratio drops to exp(0.5), about 1.65. We’ve held the scores fixed here so we can isolate the effect of adding words. In a real sentence the scores can change as well.</p><pre class="python"><code>from math import exp

# Keep the original scores for dog, ball and chased.
# Each extra position gets the same score as ball.
for scale in (1, 8):
    dog, ball, chased = [exp(s / scale) for s in (8, 4, 0)]
    for count in (1, 2, 54, 55):
        total = dog + count * ball + chased
        print(scale, count, round(100*dog/total, 3), round(100*count*ball/total, 3))</code></pre></details></div>
<p class="ref"><em>Reading</em> · <a href="https://arxiv.org/abs/1706.03762">Attention Is All You Need</a>, §3.2.1 and footnote 4.</p></div>
</section>
