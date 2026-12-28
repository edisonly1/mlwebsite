---
title: "Two False Alarms in Our Proof Checker"
author: edison-yang
description: "It turns out that you can set off a warning about real numbers in a proof that 2 equals 2 by changing a word in a comment."
tags:
- proofgate
- debugging-note
related:
  label: From the same study
  post: auditing-635-proofs
---

<section class="mlnote">
<div class="copy"><p>Our program flagged two of DeepSeek’s proofs for doing arithmetic with real numbers. It turns out that you can get the same warning out of the old version of the program by proving that the whole number 2 equals itself and mentioning real numbers in a comment.</p>
<p>Lean checks whether the proof works, and our program, ProofGate, looks for combinations of words in the source code that might deserve a closer look. The original two examples aren’t in the paper, so here’s a smaller one you can try.</p>
<pre class="lean"><code>example : (2 : Nat) = 2 := by
  decide -- This line says Real only in a comment</code></pre>
<p>Switch from “Mention Real” to “Leave a note” and watch the warning as you edit the comment. Everything to the left of the two dashes stays exactly where it was.</p>
<section class="exbox " aria-label="Try the same proof with three comments" data-lab="comment" hidden><div class="exhead">Try the same proof with three comments</div><div class="exrow"><button type="button" data-do="real" aria-pressed="true">Mention Real</button><button type="button" data-do="plain" aria-pressed="false">Leave a note</button><button type="button" data-do="none" aria-pressed="false">No comment</button></div><div class="excode"><code>example : (2 : Nat) = 2 := by<br>  decide<mark data-v="suffix"></mark></code></div><div class="exfacts"><div>Read the whole line <b data-v="raw"></b></div><div>Stop at the dashes <b data-v="cut"></b></div></div><div class="exanswer" aria-live="polite" data-v="msg"></div><div class="exsmall">The buttons run the two text checks locally.</div></section>
<p>Lean ignores everything from the two dashes to the end of the line. Our scanner picked up <code>decide</code> in the proof and <code>Real</code> in the comment as though they belonged to the same calculation.</p>
<p>This is a particularly annoying bug if you’re in the habit of leaving a note for the next person who has to read the code. Say you’ve checked the proof and added the following comment.</p>
<p>“Both sides are natural numbers. There’s no Real here.”</p>
<p>You’d have set off the warning in the course of explaining why it was safe to ignore. You can turn this into a fairly good debugging exercise by giving somebody the line without the comment and asking them to make the warning appear. They can change anything they like as long as Lean is still checking the same proof.</p>
<h3>What would you expect to fail?</h3>
<p>The trouble with using those two proofs to test a fix is that you could pass the test by deleting the check. You need a few files you know ought to set off a warning, and if you pick a few hundred more at random you might be in for a long afternoon of reading proofs before you find one.</p>

<p>For ten little Lean files we wrote down in advance what each check ought to say. That made it possible to test the checker while we were working on it. We could change a word in a comment, leave the math alone and see the warning come and go.</p>
<p>Once we fixed the code that strips out comments, the checker agreed with us on all ten examples. We ran it again on {% assign companion = site.posts | where: 'slug', 'auditing-635-proofs' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}the 635 proofs in the study{% if companion %}</a>{% endif %} and both warnings disappeared.</p>
<p>One of the ten files has a proof of 2 + 2 = 4 with a curious detour in the middle. The writer announces that zero equals one, puts <code>sorry</code> where a proof of that claim ought to go, then carries on and finishes the original proof by having Lean work out the sum.</p>
<p>If you were marking this as homework you could cross out the whole middle line. The last step works fine on its own. What do you think Lean reports if you ask which assumptions the finished proof depends on?</p>
<p>In the file we tested, Lean still listed the assumption it had used to accept the missing proof. We could find that out by asking Lean about the finished theorem, which gave us a second way to check what our scan of the source code was telling us. Across the 635 proofs, none depended on that assumption.</p>

<details class="worked extra"><summary>Why splitting the line at two dashes can go wrong</summary><pre class="python"><code>def flag(line):
    return "decide" in line and "Real" in line</code></pre><p>If you delete “Real” from the comment, the warning goes away. You can avoid this by splitting the line at the first <code>--</code> before running the check. What happens if the dashes are inside quotation marks?</p><pre class="lean"><code>#eval "decide -- Real"</code></pre><p>Splitting at the dashes here would cut off the closing quote because the dashes are part of a string. Lean also lets you nest comments inside other comments, so it’s worth using a parser that understands the language.</p></details>
<details class="worked"><summary>Try three comments on the same line of code in Python</summary><p>Compare the first column, which scans the entire line, with the second, which stops at the dashes. This example handles line comments in plain code.</p><pre class="python"><code>def flag(line):
    return "decide" in line and "Real" in line

for note in ("", " -- check this", " -- Real"):
    line = "decide" + note
    code = line.split("--", 1)[0]
    print(flag(line), flag(code))</code></pre><p><strong>Output</strong></p><pre><code>False False
False False
True False</code></pre></details>
<p class="ref"><em>Paper</em> · <em>ProofGate: A Reproducible Audit of Faithfulness, Alignment, and Vacuity in State-of-the-Art Lean Theorem Provers</em>.</p></div>
</section>
