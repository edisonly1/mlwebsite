---
title: "A Perfectly Good Proof of the Wrong Thing"
author: edison-yang
description: "The three-letter proof that works for n + 0 in Lean stops working for 0 + n. There’s a clue in the way addition is defined in Lean."
tags:
- proofgate
- lean-primer
related:
  label: From the same study
  post: missing-premise
---

<section class="mlnote">
<div class="copy"><p>Let’s start by proving that adding zero to a whole number leaves it unchanged. If this were a homework assignment I’d have to be a little more specific about which side to put the zero on, since the shortest proof I know in Lean works for one of the two orders.</p>
<p><strong>Assigned</strong>   <code>0 + n = n</code><br><strong>Submitted</strong>   <code>n + 0 = n</code></p>
<p>In Lean, the program we use to check proofs, the student’s submission would look something like this. Read <code>n : Nat</code> as “let n be any whole number.” Everything up to <code>:=</code> is the claim, and what follows is the proof.</p>
<pre class="lean"><code>example (n : Nat) : n + 0 = n := by
  rfl</code></pre>
<p>Try moving the zero over to the left and see what happens to the proof. Both equations are true, so it takes a little poking around to see why <code>rfl</code>, which asks Lean to reduce both sides until they look the same, works for one of them.</p>
<p>As it happens, the first thing Lean looks at when adding two numbers is the <em>second</em> number. With <code>n + 0</code> it can return <code>n</code> right away. With <code>0 + n</code> it has to wait until it knows whether <code>n</code> is zero or the next number after something else. Fortunately somebody’s already proved the general case and put it in the library under <code>Nat.zero_add</code>.</p>
<pre class="lean"><code>example (n : Nat) : 0 + n = n := by
  exact Nat.zero_add n</code></pre>
<p>When an AI turns a math problem into Lean, we start by checking which equation it proved. Here, swapping the two sides of the addition gives another true statement. In the next example we can {% assign companion = site.posts | where: 'slug', 'missing-premise' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}try a particular number{% if companion %}</a>{% endif %} and watch the translation fall apart.</p>
<p>You can put a conjecture into Lean long before you know how to prove it. This is how the Riemann hypothesis came up in <a href="https://leanprover-community.github.io/archive/stream/287929-mathlib4/topic/Statements.20of.20conjectures.20%28without.20a.20sorry%29.html">a discussion about what belongs in Lean’s math library</a>. Anyone writing a proof that begins “Assume the Riemann hypothesis” could refer to the same definition, which also gives anyone checking a future proof a statement to compare it with.</p>
<p><em>Update, December 20, 2026.</em> On November 20, Levent Alpöge announced a proof of the Riemann hypothesis formally verified in Lean. The <a href="https://math.mit.edu/~drew/grh/">verification notes</a> list the statement from Lean’s math library alongside the authors’ version and show how the two agree.</p>
<p class="ref"><em>Paper</em> · <em>ProofGate: A Reproducible Audit of Faithfulness, Alignment, and Vacuity in State-of-the-Art Lean Theorem Provers</em>.</p></div>
</section>
