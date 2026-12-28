---
title: "Try B Before A and the Proof Goes Through"
author: andrew-kim
description: "The program can finish a proof in two steps if it starts with B. If it tries A first, it ends up skipping the last line of the proof because it thinks it’s been there before."
tags:
- independent-notes
- python-experiment
related:
  label: Related note
  post: identical-goals
---

<section class="mlnote">
<div class="copy"><p>We can stop following a line of reasoning as soon as we’ve established that it leaves us with a problem we’ve already tried to solve. In a proof search that saves a lot of time, as long as we can tell when two problems are the same. Here the search can start with either A or B. Starting with B finishes the proof in one more step, while starting with A exhausts the list of possibilities.</p>
<p>The program keeps a list called <code>seen</code> so it can skip over lines of math it’s already worked on. If you’ve seen {% assign companion = site.posts | where: 'slug', 'identical-goals' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}the two Lean windows{% if companion %}</a>{% endif %}, you might be able to guess what goes wrong. A and B leave exactly the same text on the screen.</p>
<figure style="max-width:700px"><div class="snap"><img src="{{ '/images/blog/arrival.svg' | relative_url }}" alt="A first makes search skip B, where a known continuation succeeds. B first allows that continuation to run." decoding="async"></div><figcaption>Let B arrive first and the known continuation works. Let A arrive first and the cache rules out the chance to try it on B.</figcaption></figure>
<p>When the program starts with A, it copies the line into <code>seen</code> and the next step fails. Now it tries B, recognizes the line it saved a moment ago and skips the step that would have finished the proof.</p>
<p>Run B first and the proof goes through before the program ever looks at A. If you always tried the steps in that order, how would you find the bug?</p>
<details class="worked" open><summary>Try both orders in Python</summary><p>The first column uses the text alone. The second also records whether we got there by A or B.</p><pre class="python"><code>def can_finish(order, use_structure):
    seen = set()
    for path in order:
        display = "same visible goal"
        key = (display, path) if use_structure else display
        if key in seen:
            continue
        seen.add(key)
        if path == "B":
            return True
    return False

for order in ("AB", "BA"):
    print(order, can_finish(order, False), can_finish(order, True))</code></pre><p><strong>Output</strong></p><pre><code>AB False True
BA True True</code></pre></details>
<p>You can run into a similar problem trying to settle a claim of <a href="https://rcc.fide.com/wp-content/uploads/2022/03/FIDE_Laws-Of_Chess_1997.pdf#page=10">threefold repetition</a> in chess. How much could you tell from three photos of the board with every piece in exactly the same place?</p>
<p>For example, White might have had the right to castle in the first photo and moved the king one square and back between photos. By the time you took the next one, every piece could be back where it started, with the same player to move, and White would have lost the right to castle.</p>
<p>Back in Python, try <code>AAB</code>. With the path letter in its notes the program recognizes the second A as a repeat and still gives B a turn. In Lean we’d need to keep the underlying math that the two windows display the same way.</p></div>
</section>
