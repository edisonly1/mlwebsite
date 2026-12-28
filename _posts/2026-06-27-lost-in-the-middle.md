---
title: "Following the Summary, a Day Late"
author: akshaj-agadi
description: "Imagine if you handed in your problem set on Friday and found you’d lost points for being late. Friday is right there in the AI summary of the syllabus, next to “problem set.”"
tags:
- independent-notes
- reading-note
related:
  label: Related note
  post: what-to-remember
---

<section class="mlnote">
<div class="copy"><p>Imagine if you turned in your problem set on Friday, opened the grade book a week later and found you’d lost points for handing it in late. Friday is right there in the summary your AI assistant made of the syllabus. There was a lab report due that week, too.</p>
<blockquote>
<p><strong>Syllabus</strong><br>The lab report is due Friday. The problem set is due Thursday.</p>
</blockquote>
<blockquote>
<p><strong>Summary</strong><br>The lab report is due Thursday. The problem set is due Friday.</p>
</blockquote>
<p>Try crossing out each word in the syllabus as you find it in the summary. You’ll get to the end with nothing left over. Now try it with “lab report, Friday” and “problem set, Thursday” as the two things you’re looking for.</p>
<details class="worked"><summary>Try grading the summary by counting words in Python</summary><p>Run both checks on the sentences above to see how comparing word counts differs from matching each assignment to its deadline.</p><pre class="python"><code>from collections import Counter

original = "The lab report is due Friday. The problem set is due Thursday."
summary = "The lab report is due Thursday. The problem set is due Friday."

def deadlines(text):
    lines = text.rstrip(".").split(". ")
    return dict(line.split(" is due ") for line in lines)

print(Counter(original.split()) == Counter(summary.split()))
print(deadlines(original) == deadlines(summary))</code></pre><p><strong>Output</strong></p><pre><code>True
False</code></pre></details>
<div class="followup" data-demonstration="17"><p style="font-size:inherit;line-height:inherit">Let’s add a Monday essay, a Tuesday quiz and a Wednesday project to the syllabus. If we shuffle the five days, how many versions pass the word-count test with <em>every deadline wrong</em>?</p>
<details class="worked extra"><summary>See the count for two through five assignments</summary><p>All 120 versions pass the word-count test, including 44 that put every assignment on the wrong day. Mathematicians call a shuffle that leaves nothing in its original place a <em>derangement</em>.</p><div class="table" tabindex="0"><table><thead><tr><th>Assignments</th><th>Pass the test</th><th>Every date wrong</th></tr></thead><tbody><tr><td>2</td><td>2</td><td>1</td></tr><tr><td>3</td><td>6</td><td>2</td></tr><tr><td>4</td><td>24</td><td>9</td></tr><tr><td>5</td><td>120</td><td>44</td></tr></tbody></table></div><p>We counted every possible shuffle here, so the fraction tells us how often a random shuffle would get every deadline wrong. An AI summarizer could make some swaps more often than others.</p><pre class="python"><code>from collections import Counter
from itertools import permutations

days = ('Friday', 'Thursday', 'Monday', 'Tuesday', 'Wednesday')
work = ('lab report', 'problem set', 'essay', 'quiz', 'project')
def words(order):
    text = ' '.join(f'The {task} is due {day}.' for task, day in zip(work, order))
    return Counter(text.split())

for n in range(2, 6):
    correct = days[:n]
    scores = Counter()
    for order in permutations(correct):
        assert words(order) == words(correct)
        scores[sum(a == b for a, b in zip(order, correct))] += 1
    print(n, 'assignments:', sum(scores.values()), 'pass,', scores[0],
          'all dates wrong,', scores[n], 'fully correct')</code></pre><small style="display:block;margin-top:1em;color:#526578;font:13px system-ui">Enumeration of possible timetables</small></details></div>
<p>In <em>Lost in the Middle</em> the authors tried moving the line containing the answer up and down a long document to see where a model would have the easiest time finding it. Several models did better with the line near either end.</p>
<p>In <a href="https://papers.neurips.cc/paper_files/paper/2025/file/0cc540ef357216738768caaa7301b615-Paper-Conference.pdf#page=3">one experiment</a>, the authors slipped a recommendation for a good place to eat a sandwich into an essay about addiction. To find out if the model had picked it up they asked what to do in San Francisco, hoping to hear about lunch in Dolores Park.</p>
<p>Here’s a variation on that experiment. Put the sandwich on Thursday’s calendar and a plan for pizza on Friday’s, a few pages away. “Sandwiches on Friday, pizza on Thursday” would still get full marks from our word counter.</p>
<p>Back in the classroom, we could save the answer “Friday” and still have no idea where the mix-up occurred. To tell whether the model swapped the dates while taking notes or misread a perfectly good summary later on, we’d need a copy of the notes.</p>
<p class="ref"><em>Reading</em> · <a href="https://arxiv.org/abs/2307.03172">Lost in the Middle</a>.</p></div>
</section>
