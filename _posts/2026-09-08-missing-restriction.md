---
title: "Why Did Gemini Say It Didn’t Know?"
author: neel-marripalapu
description: "Gemini said it didn’t know the answer 37 times. According to the program we’d written to check its notes, it had copied down the answer every time."
tags:
- long-context-memory
- experiment-walkthrough
related:
  label: From the same study
  post: seven-summaries
---

<section class="mlnote">
<div class="copy"><p>In our experiments, we found that Gemini answered UNKNOWN on 37 of 80 questions about a table of 16 accounts. Going by the program we’d written to check Gemini’s notes, it had copied down the account number and the corresponding code on all 80 occasions.</p>
<p>To see what the program was picking up, take an account called X17 with the code R4 and try running the check by eye.</p>
<div class="table" tabindex="0"><table><thead><tr><th scope="col">Notes</th><th scope="col">Our check</th></tr></thead><tbody><tr><td><code>X17 has R4. X03 has R8.</code></td><td>Match</td></tr><tr><td><code>X17 has R8. X03 has R4.</code></td><td>Match</td></tr></tbody></table></div>
<p>As long as X17 and R4 appeared on the same line or within 120 characters of one another, we counted a match. You can see both rows pass, including the one that would have you look up X17 and come back with R8.</p>
<details class="worked"><summary>See why a nearby code can fool the check in Python</summary><p>The first column tells you whether X17 and R4 appear on the same line. The second tells you whether X17 has the code R4.</p><pre class="python"><code>for line in ("X17 has R4. X03 has R8.", "X17 has R8. X03 has R4."):
    rows = line.rstrip(".").split(". ")
    table = dict(row.split(" has ") for row in rows)
    nearby = "X17" in line and "R4" in line
    print(nearby, table["X17"] == "R4")</code></pre><p><strong>Output</strong></p><pre><code>True True
True False</code></pre></details>
<p>We’d told Gemini to write <code>UNKNOWN</code> if it couldn’t tell which code went with the account. Since our check would accept either row, we still don’t know how many of those 37 questions Gemini could have answered from its notes. One way to check would be to give someone the same notes, hide the answer key and let them write <code>UNKNOWN</code> too.</p>
<h3>A second test with 96 accounts</h3>
<p>In {% assign companion = site.posts | where: 'slug', 'what-to-remember' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}the four-row memory game{% if companion %}</a>{% endif %} you can pick the row to copy as soon as you know the account number. We tried the same thing with Gemini and a longer table (96 accounts), varying when it got to see the slip of paper with the account number on it. Sometimes we put it right next to the table and sometimes we made Gemini finish its summary of the table first.</p>
<figure style="max-width:740px;margin-inline:auto"><div class="snap"><img alt="Two trees pair the same four chunks differently. Pairing the account table with the note first yields 40 of 40 correct, versus 2 of 40 for the late pairing." src="{{ '/images/blog/pairing.png' | relative_url }}"></div><figcaption>Follow the orange box. On the right, the model writing the first summary of the table has no idea that somebody will be asking about X17.<small>Deeper Can Be Better · Figure 1, page 2</small></figcaption></figure>
<p>With the note next to the table, Gemini got 40 out of 40. Without it, the score fell to 2 out of 40, and this time we could tell what had gone missing. In 38 of the 40 summaries we could find the account number and no sign of the code.</p>
<details class="worked extra"><summary>What happened as we added more accounts?</summary><figure style="max-width:740px;margin-inline:auto"><div class="snap"><img alt="Panel A shows the accuracy advantage of early pairing. Panel B shows that when the chunks meet late, detection of the pair falls from near 100% for small tables to 5% for 96 accounts." src="{{ '/images/blog/retention.png' | relative_url }}"></div><figcaption>Try reading the red curve on the right first. At 32 accounts the pair still shows up in 39 of 40 runs. By 96 accounts it’s down to two. The blue points on the left show how much more often the model answers correctly if it sees the note early.<small>Deeper Can Be Better · Figure 3, page 4</small></figcaption></figure></details>
<p>In our experiment we knew which two documents to put together. How do you find the update to {% assign companion = site.posts | where: 'slug', 'seven-summaries' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}a flight you booked three weeks ago{% if companion %}</a>{% endif %} if the whole message reads “Can you move it to Saturday?”</p>
<p class="ref"><em>Paper</em> · <em>Deeper Can Be Better: Join Level Governs Hierarchical LLM Memory</em>.</p></div>
</section>
