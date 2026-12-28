---
title: "What One Sentence Changed for a Coding Assistant"
author: edison-yang
description: "Whether two classes that meet back to back count as one long booking depends on who’s asking. In our experiment the person who’d decided had left the answer in a test report."
tags:
- coding-agents
- experiment-design
related:
  label: From the same study
  post: touching-intervals
---

<section class="mlnote">
<div class="copy"><p>My class meets from noon to three and yours from three to six. A coding assistant we asked to merge overlapping bookings put us down for one six-hour stretch. In the version where we add a single line of text asking it to read the test report, we give it a way of finding out why the grader objected.</p>
<p>What would you add to the instructions if you had one sentence to spare and it had to work for eleven other programs too?</p>
<section hidden class="exbox trial" aria-label="Add one sentence to the instructions" data-play="edit"><div class="strip"><b>Original instruction</b><br>Modify any part of the codebase at <code>`{repo_path}`</code>.</div><div class="exsmall">The project folder includes a test report.</div><details><summary>Open the failed test</summary><div class="report"><div>Input</div><code>[0, 3] [3, 6]</code><div>Program returned</div><code>[0, 6]</code><div>Grader expected</div><code>[0, 3] [3, 6]</code></div></details><label>Your addition<textarea maxlength="320" rows="2" data-part="sentence" placeholder="What would you tell the assistant to do?"></textarea></label><div class="exrow"><button type="button" data-action="reveal" class="primary">Compare with the study</button><button type="button" data-action="reset" class="quiet">Clear</button></div><div class="exanswer" aria-live="polite" data-part="result"></div><div class="exsmall">Your draft stays on this page.</div></section>
<p>Count hours from noon and the two bookings become <code>[0, 3]</code> and <code>[3, 6]</code>. The program printed <code>[0, 6]</code>. The grader expected two separate bookings, which gives away the rule as soon as you open the report. So we tried adding a sentence asking the assistant to read the report before editing.</p>
<p>To find out how far we’d get by {% assign companion = site.posts | where: 'slug', 'recursive-improvement' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}giving the assistant a path to the report{% if companion %}</a>{% endif %}, we went back through the public logs to see which files the assistant had opened by the time it made its first edit.</p>
<p>Across 800 runs with fixed instructions, we couldn’t find a single case where the assistant opened the report before editing. Assistants that could revise their instructions usually read it first.</p>
<p>One difficulty with that comparison is that opening a file cost the assistant a turn, and the two versions got different numbers of turns. With one turn left, opening the report would use up your last chance to fix the program.</p>
<p>We gave both versions the same twelve programs and the same number of turns. For each program we compared the original instructions, a longer briefing that included advice on how to approach the job, and the original instructions with our one extra sentence.</p>
<p>On tests the assistant hadn’t seen we got almost exactly the same improvement out of the one sentence (30.3 percentage points) as we did out of the whole briefing (30.5). With the longer instructions the assistant made about twice as many calls to tools like the file reader and editor.</p>
<details class="worked extra"><summary>Compare the logs and the follow-up experiment</summary><div class="table" tabindex="0"><table><thead><tr><th scope="col">Instructions</th><th scope="col">Opened the report before editing</th></tr></thead><tbody><tr><td>Fixed · paper review</td><td>0 of 500</td></tr><tr><td>Fixed · math grading</td><td>0 of 300</td></tr><tr><td>Could change · original tasks</td><td>433 of 500</td></tr><tr><td>Could change · new tasks</td><td>232 of 250</td></tr></tbody></table></div><div class="table" tabindex="0"><table><thead><tr><th scope="col">Change to the original instruction</th><th scope="col">Gain on unseen tests</th></tr></thead><tbody><tr><td>Add a sentence asking the agent to read the report first</td><td>30.3 percentage points</td></tr><tr><td>Use the full briefing</td><td>30.5 percentage points</td></tr></tbody></table></div></details>
<p>What if the assignment already tells you to keep back-to-back classes separate? Once we spelled out the missing rule on each of the twelve programs, we couldn’t tell whether the reminder helped. We also tried giving a hint without the answer, along the lines of “Decide what to do when one class starts as the other ends.” The estimated gain was about five points, small enough that we couldn’t rule out a tie.</p>
<p class="ref"><em>Paper</em> · <em>Better at Improving? Separating Inheritance from Further Improvement in Coding Agents</em>.</p></div>
</section>
