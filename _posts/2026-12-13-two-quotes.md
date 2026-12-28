---
title: "A $2,000 Difference Between Two AI Quotes"
author: puneeth-chandrasekaran
description: "Gemini quoted us $19,000 for 200 units. When we went back to the middle of the sentence and let the buyer ask for a fixed price, the same order came to $21,000."
tags:
- streaming-agents
- trace-replay
related:
  label: From the same study
  post: two-bit-game
---

<section class="mlnote">
<div class="copy"><p>Our plan was to run a negotiation that would let the buyer get a word in halfway through the supplier’s quote. We let Gemini get as far as “The minimum order is 200 units,” and saved the conversation at the comma. That gave us a way to go back and try a different reply before Gemini had named a price.</p>
<p>For the negotiation we ran, Gemini was the supplier and DeepSeek was in your seat.</p>
<figure hidden class="exbox trial" aria-label="Your turn at the comma" data-play="quote"><div class="factline"><b>200 units</b><b>$20,000 budget</b><b>$100 each at most</b></div><div class="balloon "><strong>Supplier</strong>The minimum order is 200 units,</div><div data-part="options"><div class="exrow"><button type="button" data-action="volume" class="">I’ll commit to 200 units.</button><button type="button" data-action="lock" class="">Can you guarantee a fixed price?</button></div></div><div data-part="exchange" hidden><div class="balloon mine"><strong>You</strong><span data-part="reply"></span></div><div class="balloon "><strong>Supplier</strong><span data-part="price"></span></div></div><div class="exanswer" aria-live="polite" data-part="result"></div><div data-part="history" class="exsmall"></div><div class="exrow"><button type="button" data-action="rewind" class="quiet">Try the other reply</button><button type="button" data-action="reset" class="quiet">Reset</button></div><figcaption>Buyer and supplier messages paraphrased.</figcaption></figure>
<p>The buyer originally committed to 200 units. To try the other reply we went back to the unfinished quote and asked the supplier to lock in a price.</p>
<details class="worked"><summary>The unfinished message we saved</summary><pre class="text"><code>{"minimum_units":200,</code></pre></details>
<div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>Run</th>
<th>Buyer response</th>
<th style="text-align: right;">Minimum</th>
<th style="text-align: right;">Unit price</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Recorded interaction</td>
<td>Volume commitment</td>
<td style="text-align: right;">200</td>
<td style="text-align: right;">$95</td>
</tr>
<tr class="even">
<td>Replay</td>
<td>Price lock</td>
<td style="text-align: right;">200</td>
<td style="text-align: right;">$105</td>
</tr>
</tbody>
</table></div>
<p>The difference between the two quotes comes to $10 apiece, enough on an order of 200 to take us from $1,000 under budget to $1,000 over. We went back to the same comma for both prices, so we’d need a few more negotiations before recommending one reply over the other.</p>
<p>You can get almost exactly the same effect on screen by having the supplier finish the quote in advance and displaying it a few words at a time. Pause at the comma for the buyer to answer, then carry on printing the price you’ve already got in memory.</p>
<p>From the buyer’s end of the conversation it looks as though the supplier has stopped to listen. The way to tell whether the reply could have affected the price is to look at when the program asked for it.</p>

<p>In the run with Gemini we called the supplier twice. We saved the first half of the offer, including the minimum of 200, before asking DeepSeek to respond. Gemini could read that response when we called it back to fill in the price. You can see the exact point where we paused it by opening the unfinished message above.</p>
<h3>The supplier’s turn</h3>
<p>“At least 200 units at $95 each” and “$95 each for orders of at least 200” are two ways to make the same offer. If you’ve played {% assign companion = site.posts | where: 'slug', 'two-bit-game' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}the game with two ways to say B{% if companion %}</a>{% endif %}, you can probably see why the supplier might care which number goes first.</p>
<section hidden class="exbox trial" aria-label="What if the price comes first?" data-play="price"><div class="exhead">What if the price comes first?</div><div class="balloon "><strong>Supplier</strong>The price is $95 per unit,</div><div class="exsmall">Suppose the supplier sets a minimum of…</div><div class="exrow"><button type="button" data-action="low" class="">200 units</button><button type="button" data-action="high" class="">220 units</button></div><div class="exanswer" aria-live="polite" data-part="result"></div></section>
<p>If the supplier raises the minimum to 220 units, you’re $900 over budget at the same $95 a unit.</p>
<p>To figure out how much room you’ve got here, work backwards from the $20,000. At $95 apiece you can buy 210 for $19,950, and the next one takes you to $20,045. If you’re going to interrupt as soon as you hear the price, you can be fairly specific about the largest minimum order you can afford.</p>
<p>Now go back to the first quote. “Can we cap the minimum at 210?” would be an odd thing to ask a supplier who’d already settled on 200. The price is the part you can still do something about. That’s one reason to let the supplier pick which half of the offer to put on the table first.</p>

<p>For the contract games in the paper we could turn off the buyer’s ability to interrupt and still let the supplier choose the wording. Think of sending both fields in an email. You can read the price first, but by the time you hit Reply the minimum has been set.</p>
<p>We played twenty games with each model. On average, both Gemini and DeepSeek scored better when they could choose how to word the offer and the buyer could interrupt. When we made the buyer wait for the whole message, the advantage of choosing the wording all but disappeared.</p>
<p>If you’re building the buyer, try putting a timestamp on each half of the offer and one on the reply. In the $95 run you’d expect to find the reply somewhere between the first two timestamps. If the price already had a timestamp by the time the buyer saw the minimum, you could let the buyer interrupt all afternoon without saving a cent.</p>

<p class="ref"><em>Paper</em> · <em>Semantic Multiplicity Creates Strategic Flexibility in Streaming AI Agents</em>.</p></div>
</section>
