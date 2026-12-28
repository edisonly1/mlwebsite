---
title: "A Few Notes from ICML in Seoul"
author: edison-yang
description: "Anyone trying to see all 40 posters in an hour at our ICML workshop had about 90 seconds for each one, including the walk. Here’s how much of ProofGate I can fit into that time."
tags:
- proofgate
- conference-reflection
related:
  label: From the same study
  post: proving-a-theorem
---

<section class="mlnote">
<div class="copy"><p>ICML 2026 took place in Seoul, and I was there in July to present ProofGate at the AI for Math workshop. Up until the trip, most of the people I’d talked to about the project were the same two people I’d written the paper with, Rithik Satarla and Neel Marripalapu. I had to work out how much of it I could explain to somebody walking by the poster with a couple of minutes to spare.</p>
<p>For some idea of how much time that is, there were 40 boards on the program in Hall A and two hour-long poster sessions. If you wanted to get around to all 40 in one session you had about 90 seconds apiece, including the walk. In the paper we spend a fair chunk of the abstract introducing four different checks. Here’s one of them, “statement alignment,” in about the time it takes to read a line of math.</p>
<p>How many positive integers are less than ten?</p>
<p>You get nine, counting from 1 through 9. All I have to do to change the answer when I type the problem into Lean, the program we use to check proofs, is put a little line under the second less-than sign.</p>
<p><strong>On paper</strong>   <code>0 &lt; n &lt; 10</code><br><strong>In Lean, after the slip</strong>   <code>0 &lt; n ≤ 10</code></p>
<p>The extra line lets ten onto the list. I can now give Lean a perfectly good proof that there are ten numbers and get the original question wrong. In ProofGate we went through hundreds of AI-generated proofs looking for ways to catch mistakes like this.</p>
<figure style="max-width:735px"><div class="snap"><img src="{{ '/images/blog/proofgate-heading.png' | relative_url }}" alt="The paper’s full title is ProofGate: A Reproducible Audit of Faithfulness, Alignment, and Vacuity in State-of-the-Art Lean Theorem Provers. The authors are Edison Yang, Rithik Satarla and Neel Marripalapu." decoding="async"></div><figcaption>The paper I presented at the AI for Math workshop on July 11.<small>ProofGate · First page of the paper</small></figcaption></figure>
<p>A related ICML paper, <a href="https://proceedings.mlr.press/v306/wang26cg.html">FormalRx</a>, asks how much of the repair a model can do. Given the question in English and the version in Lean, can it find the mistake and suggest a correction? In this example it would have to change the second inequality and leave the first one alone.</p>
<h3>Another way to read a poster</h3>
<p>A paper that got me thinking about what you could do in those 90 seconds was <a href="https://proceedings.mlr.press/v306/dionisopoulos26a.html">this ICML paper on chess</a>. The authors found positions where the move a model played didn’t fit the explanation it gave. You could put the board up, give half the people looking at it the explanation and see who comes closest to guessing the move.</p>
<p>For our poster I’d try a variation on the counting problem. Give half the room the line with the extra stroke under the less-than sign and ask everybody to write the English question in symbols. Would more people make the same slip if they’d seen it first?</p>
<p>For a slightly harder comparison, try <code>0 &lt; n &lt; 10</code> alongside <code>1 ≤ n ≤ 9</code>. Every number and both signs have changed, and you still get exactly the same nine integers. Put those next to the first pair and ask people which translation they’d flag, and I think that would comfortably take care of my minute and a half.</p>

<h3>Outside the conference</h3>
<p>I spent a couple of evenings exploring Seoul and trying the street food, and was surprised at how often I ran into people from ICML once we were all out in the city.</p>
<p class="ref"><em>Conference</em> · <a href="https://ai4math2026.github.io/">3rd AI for Math Workshop at ICML 2026</a> · July 11, COEX, Seoul.</p></div>
</section>
