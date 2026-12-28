---
title: "197 Proofs Out of How Many Attempts?"
author: edison-yang
description: "When we tried to calculate a success rate for an AI that writes proofs, we had a folder full of correct solutions and no record of how many problems it had attempted."
tags:
- proofgate
- audit-retrospective
related:
  label: From the same study
  post: icml-in-seoul
---

<section class="mlnote">
<div class="copy"><p>When we were counting the proofs we could check for ProofGate, we came across a file called dataset/minif2f.jsonl with 244 math problems in it, each ending in sorry. You may have seen the word sorry in a Lean tutorial where the author wants to leave an exercise for the reader.</p>
<p>That file came with Goedel-Prover-V2. Open any entry and you can see exactly where to start typing a solution. If you’ve ever downloaded a programming assignment and found a function with <code>TODO</code> where the code should go, you’ve seen much the same thing.</p>
<p>You can see how this might go wrong if you’re writing a program to grade the submissions. A search for <code>sorry</code> turns up 244 unfinished proofs, which is exactly what it would have turned up the day before you handed out the assignment.</p>
<p>What we needed was a copy of the file <em>after</em> the model had worked on it. We couldn’t find the corresponding solutions in that release. We could download the model and let it try the problems again, but if it came back with a different proof, which one would we be checking? That’s how the 244 problems ended up in a footnote to the table.</p>

<figure style="max-width:735px"><div class="snap"><img src="{{ '/images/blog/proofs.png' | relative_url }}" alt="The three sets of released proofs contain 217, 221 and 197 examples. Goedel-Prover-V2 has a zero and a footnote explaining the 244 input templates." decoding="async"></div><figcaption>The footnote on the last row explains why the count stops at 635. The 244 unfinished entries were problems for the prover to solve.<small>ProofGate · Table 2 with footnote, page 6</small></figcaption></figure>
<h3>A folder with 197 completed proofs</h3>
<p>With Kimina we had almost the reverse problem. We could read all 197 proofs in the release, right down to the last line of each one, and still couldn’t work out from the files how many problems the model had attempted.</p>
<p>The obvious thing to do with 197 proofs and a test of 244 problems is to divide one number by the other. You get 80.7%. To call that a success rate, though, you’d have to know that the model tried every problem and that whoever put the folder together kept one solution for each problem it solved.</p>
<p>For that matter, a folder containing the first proof that worked for each problem would look much the same whether the model got there on its first try or its hundredth.</p>

<p>If you and I both hand in ten correct solutions, you might have solved every problem you attempted while I picked my best ten out of a hundred.</p>
<h3>Where the number 186 came from</h3>
<p>We did get to use 197 as the bottom of a fraction. Eleven of the proofs asked Lean to settle a calculation by compiling and running a program. If you’re happy to trust the compiler to translate the calculation correctly, all 197 cleared this part of the audit. If you want Lean’s small proof checker to be able to check the result without that extra assumption, you’re left with 186.</p>
<p>You can find the eleven by searching the files for <code>native_decide</code>. Nine of them turn up in the number theory problems, so that’s a good place to start if you want to see one of the calculations.</p>

<p>So the 94.4% in our paper is 186 out of 197. It tells you how many of the released proofs cleared the stricter check. For a question as simple as “How often does Kimina get it on the first try?” we’d need a record of the first tries, including all the ones that went nowhere.</p>
<p><small>From the workshop · {% assign companion = site.posts | where: 'slug', 'icml-in-seoul' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}A few notes from presenting ProofGate in Seoul{% if companion %}</a>{% endif %}</small></p>
<p class="ref"><em>Paper</em> · <em>ProofGate: A Reproducible Audit of Faithfulness, Alignment, and Vacuity in State-of-the-Art Lean Theorem Provers</em>.</p></div>
</section>
