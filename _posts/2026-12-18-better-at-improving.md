---
title: "Our AI Editor Sent Back the Same File 36 Times"
author: edison-yang
description: "The programs written with the newer instructions passed 84% of the tests, up from 55%. What made this result odd was that we got almost exactly the same improvement with the editor turned off."
tags:
- coding-agents
- research-retrospective
related:
  label: From the same study
  post: recursive-improvement
---

<section class="mlnote">
<div class="copy"><p>The programs our coding assistant wrote passed about 55% of the tests with one set of instructions and 84% with another. What made this result odd was that these were the scores we got before we let the AI editor near either file. When we did give it the newer file to improve, it sent back a copy of what we’d given it on all 36 tries.</p>
<p>If you’ve ever had to remind a coding assistant for the third time to run the tests, you’ve probably been tempted to put “run the tests” in a file it reads at the beginning of every job.</p>
<p>Now give the assistant permission to edit the file. If it figures out a useful way of finding bugs on Monday, it can leave itself a note for Tuesday. By Tuesday afternoon the programs it writes are passing more tests. How much of that improvement would you credit to the assistant getting better at writing its own instructions?</p>
<p>We had a chance to try this with a program called Hyperagents. The researchers had released two versions of the instructions, which meant we could go back and run the same coding jobs with either one.</p>
<p><em>What happens if we skip the editor altogether?</em></p>
<p>The original instruction gave the assistant permission to change any part of the code and told it where to find the project. The updated version included {% assign companion = site.posts | where: 'slug', 'comparing-editors' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}advice about reading the test report{% if companion %}</a>{% endif %} from a previous round.</p>
<p>Take the program that merges overlapping bookings on a calendar. Someone’s booked the room from noon to three and somebody else wants it from three to six. The program gives us a single booking from noon to six. Depending on whether you’re keeping track of who has the room or when to turn the heating on, that might be exactly what you want.</p>
<p>In the test report you can read straight across from the single booking under “actual” to the two separate bookings under “expected.” You could spend a long time reading the calendar code trying to work out what the person who set the problem meant by an overlap. In the report you can see it in one line.</p>

<p>For our first comparison we gave the files straight to the coding assistants. With the original file the programs they wrote passed about 55% of the tests, and with the updated one they passed 84%. That gives us a lead of 29.7 percentage points before either editor got a turn, compared with 29.3 afterward.</p>
<p>In other words, we could have got almost exactly the same result on Tuesday by copying Monday’s file.</p>

<h3>Two copies of the one-line file</h3>
<p>This time we gave each editor a fresh copy of the same one-line file. To pass along the advice about reading the report, the updated editor would have to put it back in.</p>
<p>With both editors starting from the same line, the updated editor’s lead fell to about three percentage points. The results were too close to tell which editor would do better on another set of tasks.</p>
<p>We ran the comparison six times apiece in six different starting situations. Out of those 36 tries the updated editor made a change four times and the original editor six. At this point it’s worth going back and reading exactly what we’d asked them to do.</p>
<p>Say somebody gives you a folder full of code, a failing test and permission to change anything. If you went straight to the calendar program and fixed the bug, would it occur to you that you’d also been asked to rewrite the instructions for the next programmer?</p>

<details class="worked extra"><summary>See the three comparisons from the first experiment</summary><div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>MiMo-V2.5 comparison</th>
<th style="text-align: right;">Difference in percentage points</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>M1’s lead before either version edits itself</td>
<td style="text-align: right;">+29.7</td>
</tr>
<tr class="even">
<td>Lead after each gets to revise its own copy</td>
<td style="text-align: right;">+29.3</td>
</tr>
<tr class="odd">
<td>Lead when both editors start with M0</td>
<td style="text-align: right;">+3.1</td>
</tr>
</tbody>
</table></div><figure style="max-width:565px"><div class="snap"><img src="{{ '/images/blog/successors.png' | relative_url }}" alt="The inherited-start differences in magenta are near 0.30. With a common starting file, the teal estimates are close to zero and their intervals span zero." decoding="async"></div><figcaption>The magenta points include the advantage the editors started with. For the first teal point they both had to work on the original file. Its interval extends to either side of zero.<small>Better at Improving? · Figure 5, page 20 · MiMo-V2.5</small></figcaption></figure></details>
<h3>A second model and 52 untouched files</h3>
<p>When we switched from MiMo-V2.5 to MiMo-V2.6-Flash, the updated editor pulled ahead with both editors starting from the one-line file. It changed the file in 43 of 52 attempts. The original editor left all 52 copies alone.</p>
<p>This time we added a sentence asking each editor to revise the instructions so the next assistant would write better programs. We left it up to the editor to decide what advice to give. The original editor now made changes in 50 of 52 attempts and the updated one in 51. The gap in test scores fell from about 15 percentage points to less than one.</p>
<p>In 49 of those 50 revisions the original editor asked the next assistant to read the test results. Given a direct request to edit the instructions, it had come up with much the same advice we’d found in the updated file at the start.</p>
<h3>Who opens the report anyway?</h3>
<p>One way of telling whether it’s worth adding that line to your own instructions is to give the assistant a few bugs and watch which files it opens before you say anything about the tests.</p>
<p>On twelve programs we tried, DeepSeek opened the report on its own twelve times and Gemini did it ten times. MiMo, GLM and Grok each opened it at most twice. The three that usually skipped the report were the ones that benefited from the reminder. With DeepSeek the score stayed the same.</p>
<p>As for Wednesday’s file, one candidate for the next line is “find a second case that fails for the same reason.” If the assistant fixed the calendar by making a special exception for three o’clock, a pair of classes meeting at four should catch it. We followed the file through one round of editing, so we don’t know whether the assistant would get around to suggesting a test like that on its own.</p>

<p><em>P.S.</em> If you’ve seen <a href="https://gwern.net/doc/ai/1966-good.pdf#page=3">I. J. Good’s argument about an “intelligence explosion”</a>, read one paragraph further. Good mentions a science fiction story in which the machine refuses to design a better one for fear of losing its job. Does anyone know the title?</p>
<p class="ref"><em>Paper</em> · <em>Better at Improving? Separating Inheritance from Further Improvement in Coding Agents</em>.</p></div>
</section>
