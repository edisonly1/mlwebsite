---
title: "Two Ways to Say B"
author: andrew-kim
description: "If I say 10 and you say 01, we’ve agreed on contract B. Depending on how we take turns, we can figure that out halfway through the negotiation."
tags:
- streaming-agents
- two-player-game
related:
  label: From the same study
  post: two-quotes
---

<section class="mlnote">
<div class="copy"><p>For simplicity, let’s consider a negotiation in which there are three contracts on the table and we each get two digits to say which one we want. That gives us four possible messages for three contracts. I’m buying, you’re selling, and we’ve agreed to let the middle contract have the spare message.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>Message</th>
<th>Contract</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>00</td>
<td>A</td>
</tr>
<tr class="even">
<td>01</td>
<td>B</td>
</tr>
<tr class="odd">
<td>10</td>
<td>B</td>
</tr>
<tr class="even">
<td>11</td>
<td>C</td>
</tr>
</tbody>
</table></div>
<p>We’ll take turns sending one digit at a time, starting with me. Each player can see what the other has sent so far. You win if the deal you offer matches the one I ask for. In the practice round, see if you can work out what we’ll agree on before either of us sends a second digit.</p>
<section hidden class="exbox trial" aria-label="A practice round with all four codes" data-play="round"><div class="exfacts"><div>Buyer<b data-part="request">_ _</b></div><div>Supplier<b data-part="offer">_ _</b></div></div><div class="exanswer" aria-live="polite" data-part="result"></div><div class="exrow"><button type="button" data-action="next" class="primary">Start negotiating</button><button type="button" data-action="reset" class="quiet">Replay</button></div></section>
<p>After my 1 I can still ask for B or C, and after your 0 you can offer A or B. We’ve already settled on B, the only deal we have in common, although it’ll come out as 10 on my side of the table and 01 on yours.</p>
<p>Cross out 10 on your side for a moment. You didn’t use it in the practice round, and looking down the table you can still find a way to offer every deal.</p>
<p>This time I’m playing against you. Because I get to see your first digit before I have to send my second, I can ask for a deal you can’t offer if there is one. Try opening with each digit, then put 10 back and play again.</p>
<section class="exbox " aria-label="Your turn as the supplier" data-lab="game" hidden><div class="exhead">Your turn as the supplier</div><div class="exrow"><label>Supplier messages<select data-in="ban"><option value="10">Remove 10</option><option value="01">Remove 01</option><option value="">Keep all four</option></select></label><label>Buyer timing<select data-in="timing"><option value="late">One digit at a time</option><option value="early">See both digits first</option></select></label></div><div class="exkey"><span data-v="key0">00 → A</span><span data-v="key1">01 → B</span><span data-v="key2">10 → B</span><span data-v="key3">11 → C</span></div><div class="exfacts"><div>Buyer’s request<b data-v="buyer"></b></div><div>Your offer<b data-v="supplier"></b></div></div><div class="exsmall" data-v="step"></div><div class="exrow"><button type="button" data-do="0">Send 0</button><button type="button" data-do="1">Send 1</button><button type="button" data-do="reset">Play again</button></div><div class="exanswer" aria-live="polite" data-v="msg"></div></section>
<h3>Suppose I start with 1</h3>
<p>If I send 0 next, I’ve asked for B. If I send 1, I’ve asked for C. Which of those can you still offer once I’ve seen your first digit?</p>
<div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>First bit</th>
<th>Original</th>
<th>Delete 10</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>0</td>
<td>A, B</td>
<td>A, B</td>
</tr>
<tr class="even">
<td>1</td>
<td>B, C</td>
<td>C</td>
</tr>
</tbody>
</table></div>
<p>If you start with 0, I can ask for C, and if you start with 1, I can ask for B. With <code>10</code> crossed out, you have to rule out one of those deals before I’ve committed to either.</p>
<figure style="max-width:404px"><div class="snap"><img src="{{ '/images/blog/contracts.png' | relative_url }}" alt="The left branch leads to A and B. The right leads to B and C. Contract B can be selected after either first bit." decoding="async"></div><figcaption>The two circled leaves both lead to contract B. Try covering one with your thumb before you choose the first bit.<small>Semantic Multiplicity Creates Strategic Flexibility in Streaming AI Agents · Figure 1a, page 2</small></figcaption></figure>
<p>Once you put 10 back you can win by copying whatever I send, one digit at a time. In particular, if I start with 1 you can safely send back a 1, knowing you can still offer B as well as C.</p>
<p>Try “See both digits first.” Now you can get by with either spelling of B because you know which deal I want before you commit to anything.</p>
<h3>Where this comes up in a chat</h3>
<p>It’s a little easier to see where this comes up in a negotiation if you write out an offer both ways, “200 units at $95 each” and “$95 each for 200 units.” What can the buyer do with the first half of each message? We {% assign companion = site.posts | where: 'slug', 'two-quotes' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}paused a supplier halfway through a quote{% if companion %}</a>{% endif %} to find out.</p>
<details class="worked"><summary>Find every first move that still lets you win in Python</summary><p>Your friend opened with 1, so the rest of your message has to leave B and C available. Try removing 01 instead and changing the required contracts to A and B.</p><pre class="python"><code>offers = {"00": "A", "01": "B", "10": "B", "11": "C"}

def safe_moves(book):
    moves = []
    for first in "01":
        left = {v for k, v in book.items() if k[0] == first}
        if {"B", "C"} &lt;= left:
            moves.append(first)
    return moves

print(safe_moves(offers))
del offers["10"]
print(safe_moves(offers))</code></pre><p><strong>Output</strong></p><pre><code>['1']
[]</code></pre></details>
<p class="ref"><em>Paper</em> · <em>Semantic Multiplicity Creates Strategic Flexibility in Streaming AI Agents</em>.</p></div>
</section>
