---
title: "The One Minute That Changes the Answer"
author: edison-yang
description: "If your class starts at three, I can try 120 different end times for mine and learn nothing about how the calendar handles back-to-back classes. All I have to do is leave out three o’clock."
tags:
- coding-agents
- code-puzzle
related:
  label: From the same study
  post: better-at-improving
---

<section class="mlnote">
<div class="copy"><p>My class starts at noon and yours starts at three. One thing to notice is that I can let my class out a minute early or run a minute late and in either case it’s easy to tell whether we’ve double-booked the room. The case we had trouble with in a programming assignment was the one where I finish on time.</p>
<p>For example, imagine running the app on a pair of classes, one from noon to three and the other from three to six. Counting the hours from noon gives us <code>[0, 3]</code> and <code>[3, 6]</code>. This was one of the cases we gave a coding assistant.</p>
<p>The two versions of the rule differ by an equals sign.</p>
<pre class="python"><code>next_start &lt;= current_end  # merge when they touch
next_start &lt; current_end   # keep touching intervals separate</code></pre>
<p>On those two bookings our program returned <code>[0, 6]</code>, one continuous reservation from noon to six. The grader wanted the two reservations back separately, so for this assignment we’d keep the second line.</p>
<p>If the first class lets out at 2:59, both versions leave the bookings alone. If it runs until 3:01, both merge them. Go through all 121 possible end times a minute apart from two to four and the one time you can tell the programs apart is 3:00.</p>
<details class="worked"><summary>Try a test suite that misses the bug in Python</summary><p>Here the end of the first class can be any minute from 2 to 4 p.m. Leave out exactly 3 p.m. and both rules agree on all 120 remaining cases.</p><pre class="python"><code>start = 3 * 60
ends = range(2 * 60, 4 * 60 + 1)

def disagree(end):
    return (start &lt;= end) != (start &lt; end)

print([end for end in ends if end != start and disagree(end)])
print([end for end in ends if disagree(end)])</code></pre><p><strong>Output</strong></p><pre><code>[]
[180]</code></pre></details>
<h3>How much does a hint give away?</h3>
<p>We tried three versions of each assignment, starting with the description that left the rule out. In the second we gave a hint along the lines of “pay special attention to intervals that touch,” and in the third we told the assistant to keep those intervals separate.</p>
<p>In {% assign companion = site.posts | where: 'slug', 'comparing-editors' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}an earlier post{% if companion %}</a>{% endif %} we looked at what happened when we reminded the assistant to read the test report. Here we tried adding the reminder to each of the three versions. With the rule missing, it raised the share of tests passed by about 37 percentage points on average.</p>
<p>The hint narrowed the search to one minute without saying what to do at that minute. With the hint in place, the results were too close to tell whether reminding the assistant to read the report helped.</p>
<details class="worked extra"><summary>Compare all three versions of the assignment</summary><figure style="max-width:384px;margin-inline:auto"><div class="snap"><img alt="Effect of asking an editor to read the report on the share of tests passed, with task descriptions ranging from minimal to explicit." src="{{ '/images/blog/intervals.png' | relative_url }}"></div><figcaption>The gray dots are the individual programs and the purple dots are the averages. Moving from the first column to the second means telling the editor there’s a choice to make, without saying which choice the tests expect.<small>Better at Improving? · Figure 4a, page 9</small></figcaption></figure></details>
<details class="worked"><summary>A twenty-minute booking from 1:50 to 1:10 a.m.</summary><p>A scheduling oddity for anyone trying this in Python. On the night the clocks go back in New York, you can book a room from 1:50 a.m. to 1:10 a.m. and have it for twenty minutes. Python calls the setting that distinguishes the first 1:10 from the second <a href="https://peps.python.org/pep-0495/">fold</a>.</p><div class="followup" data-demonstration="24"><p style="font-size:inherit;line-height:inherit">Subtract those times in Python using the same New York time zone object and you get <strong>−40 minutes</strong>. In UTC the booking runs from 05:50 to 06:10, which gives you the <strong>20 minutes</strong> you spent in the room.</p>
<details class="worked extra"><summary>Follow the booking through the clock change</summary><div class="table" tabindex="0"><table><thead><tr><th>New York, Nov 2, 2025</th><th>UTC</th></tr></thead><tbody><tr><td>First 1:50 a.m.</td><td>05:50</td></tr><tr><td>Second 1:10 a.m.</td><td>06:10</td></tr></tbody></table></div><p>When the two times share a time zone object, <a href="https://docs.python.org/3/library/datetime.html#datetime-objects">Python subtracts the local clock readings</a> without adjusting for the change in offset. The UTC clock keeps running through the change.</p><pre class="python"><code>from datetime import datetime, timezone
from zoneinfo import ZoneInfo

ny = ZoneInfo('America/New_York')
start = datetime(2025, 11, 2, 1, 50, tzinfo=ny, fold=0)
end = datetime(2025, 11, 2, 1, 10, tzinfo=ny, fold=1)
print(start, end)
print('Local clock subtraction:', (end - start).total_seconds()/60)
a = start.astimezone(timezone.utc)
b = end.astimezone(timezone.utc)
print(a, b)
print('Elapsed minutes:', (b - a).total_seconds()/60)</code></pre><small style="display:block;margin-top:1em;color:#526578;font:13px system-ui">Python date and time example</small></details></div>
</details>
<p class="ref"><em>Paper</em> · <em>Better at Improving? Separating Inheritance from Further Improvement in Coding Agents</em>.</p></div>
</section>
