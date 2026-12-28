---
title: "The Three Words That Change a Math Problem"
author: neel-marripalapu
description: "Suppose the homework was to prove that every prime greater than 2 is odd and you proved it for primes greater than 100. Can you change the 100 back to a 2 and hand it in?"
tags:
- proofgate
- counterexample
related:
  label: From the same study
  post: false-alarms
---

<section class="mlnote">
<div class="copy"><p>The homework was to prove that every prime greater than 2 is odd, and the proof that came back was for every prime greater than 100. Here’s another way to write the statement incorrectly, this time by leaving out the three words “greater than 2.”</p>
<div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>Translation, read back into English</th>
<th>What happened to the problem?</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Every prime is odd.</td>
<td>We’ve added a case in which the claim is false.</td>
</tr>
<tr class="even">
<td>Every prime greater than 100 is odd.</td>
<td>We’ve dropped all the cases between 2 and 100.</td>
</tr>
</tbody>
</table></div>
<p>The first version fails at 2, the only even prime. The second is true, although a proof of it would tell us nothing about any of the primes from 3 through 97.</p>
<p>If you want to salvage the second proof, one way to go about it is to check the 24 primes from 3 through 97 by hand. Before doing all that arithmetic, though, it’s worth finding the line in the proof where you needed the number 100.</p>
<p>Let’s see how far we get with the usual argument. Any even number bigger than 2 has a divisor, namely 2, strictly between 1 and the number itself. So it can’t be prime. We’ve finished the proof and we still haven’t had occasion to use 100.</p>
<p>In a file containing that particular argument you might get away with changing 100 to 2 on the first line and leaving the rest of the proof alone. You’d have to read past the first line to find out.</p>

<p>For the version that loses the three words, we had a more immediate problem. Would the part of our program that compares two statements flag “Every prime is odd” for review?</p>
<p>On a scale where a higher number means the sentences are more alike, the original and the shortened version scored 0.545, compared with 0.121 for the original paired with an unrelated theorem. We’d asked to see anything below 0.40. The unrelated theorem duly turned up in the warnings and the missing “greater than 2” slipped through.</p>
<p>You could turn the cutoff up to 0.55 and catch this one. To see what else you’d catch, try rewriting the original as “The only even prime is two.” Almost every word has changed, and a proof of either version would go a long way toward proving the other. We’d want to know how many perfectly good rewrites we’d be asking somebody to read.</p>

<p>We could read every warning from that check and never find the missing three words. To see what else we’d missed, we’d have to sample translations it approved. The warnings themselves turned up {% assign companion = site.posts | where: 'slug', 'false-alarms' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}a different problem with two proofs from DeepSeek{% if companion %}</a>{% endif %}.</p>
<p class="ref"><em>Paper</em> · <em>ProofGate: A Reproducible Audit of Faithfulness, Alignment, and Vacuity in State-of-the-Art Lean Theorem Provers</em>.</p></div>
</section>
