---
title: "Reading Maya’s Call Log"
author: neel-marripalapu
description: "Counting the words in “Maya called Sam yesterday” and “Sam called Maya yesterday” gives the same result, unless you stop counting halfway through."
tags:
- independent-notes
- mini-experiment
related:
  label: Related note
  post: othello-board
---

<section class="mlnote">
<div class="copy"><p>“Maya called Sam yesterday.” “Sam called Maya yesterday.”</p>
<p>In this case, we have an incoming call and an outgoing call, and both descriptions use exactly the same words. A program that counts how often each name comes up can tell the two calls apart, provided it hangs on to its earlier counts.</p>
<p>By the time you’ve read either sentence you’ve seen one Maya, one Sam, one “called” and one “yesterday.” Halfway through, though, the counts look different. Let’s see how much of the call log we can put back together if we keep those earlier counts.</p>
<p>As you read each sentence from left to right, put a 1 under Maya and a 0 under every other word. Underneath each number write the average of all the numbers up to and including that one.</p>
<div class="table" tabindex="0"><table><thead><tr><th scope="col">Sentence</th><th scope="col">Through word 1</th><th scope="col">Word 2</th><th scope="col">Word 3</th><th scope="col">Word 4</th></tr></thead><tbody><tr><td>Maya called Sam yesterday</td><td>1</td><td>½</td><td>⅓</td><td>¼</td></tr><tr><td>Sam called Maya yesterday</td><td>0</td><td>0</td><td>⅓</td><td>¼</td></tr></tbody></table></div>
<p>By the time you reach “yesterday,” both averages are ¼. Go back to “called” and you get ½ for the first sentence and zero for the second.</p>
<p>Averaging the four entries in each row gives us about 0.52 for the first call and 0.15 for the second. On the second pass “yesterday” gets to use what we knew halfway through the sentence, when we’d read as far as “called.” A language model can learn how much weight to give each of those earlier positions.</p>
<details class="worked extra"><summary>Try the same calculation with two letters</summary><p>Let’s call Maya A and Sam B. A single question, or <em>query</em>, looks at both letters. Give A a key and value of 1, B a key and value of 0, and set the query to 1. We’ll leave out the position labels a transformer usually has.</p><pre class="python"><code>scores = [query * key for key in keys]
weights = softmax(scores)
answer = sum(w * v for w, v in zip(weights, values))</code></pre><p>On AB, softmax gives A about 73% of the weight and B the remaining 27%. Switching to BA swaps the order of the two terms in the sum, so we still get 0.731.</p><p>One way to tell the orders apart is to add 1 to the score of the first letter, whichever it is. Since B contributes zero, you can read the answer off the weight on A.</p><div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>Input</th>
<th>Scores with the bonus</th>
<th>Weight on A</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>AB</td>
<td>2, 0</td>
<td>0.881</td>
</tr>
<tr class="even">
<td>BA</td>
<td>1, 1</td>
<td>0.500</td>
</tr>
</tbody>
</table></div><p>There’s another way for position to creep in. Take the bonus away and go back to the running averages. Each word can look at itself and the words to its left, a rule called a <em>causal mask</em>. We’ll give all the words it can see equal weight.</p><figure style="max-width:640px"><div class="snap"><img src="{{ '/images/blog/causal.svg' | relative_url }}" alt="At the first position only one value is visible. At the second, both are visible. The two outputs average to 0.75 for AB and 0.25 for BA." decoding="async"></div><figcaption>Read down either column of means. The last position sees both values, so swapping their order only changes the first number we average.<small>Equal weights on all visible tokens</small></figcaption></figure><p>One way to think about a second layer of attention is that it gets to read the first layer’s answers. If it averages them, it gets 0.75 for AB and 0.25 for BA. For the phone calls it gets about 0.521 when Maya calls Sam and 0.146 when Sam calls Maya.</p></details>
<details class="worked"><summary>Try the test with the same last letter in Python</summary><p>With A worth 1 and B worth 0, the program prints the mean of the whole word followed by the average of the running means.</p><pre class="python"><code>from statistics import mean

for word in ("ABA", "BAA"):
    x = [int(letter == "A") for letter in word]
    running = [mean(x[:i]) for i in range(1, len(x) + 1)]
    print(word, round(mean(x), 3), round(mean(running), 3))</code></pre><p><strong>Output</strong></p><pre><code>ABA 0.667 0.722
BAA 0.667 0.389</code></pre></details>
<div class="followup" data-demonstration="5"><p style="font-size:inherit;line-height:inherit">There’s a limit to how much of the word order you can recover this way. Take the running averages from the phone call example and average them once more. Can two different strings of As and Bs give exactly the same answer, when we use exact fractions?</p>
<div style="max-width:550px;margin:20px auto;display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:3px;font:600 clamp(12px,2.6vw,18px) monospace;text-align:center"><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#126755;color:white;padding:7px 0">A</span><span style="border-radius:3px;background:#126755;color:white;padding:7px 0">A</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#126755;color:white;padding:7px 0">A</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#126755;color:white;padding:7px 0">A</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#126755;color:white;padding:7px 0">A</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span><span style="border-radius:3px;background:#126755;color:white;padding:7px 0">A</span><span style="border-radius:3px;background:#e5efee;color:#52636e;padding:7px 0">B</span></div>
<p>The two strings above have the same number of As and end in the same letter. The top string gets its first A one letter later, so its running average falls behind at position four and catches up at five. Two smaller differences later in the word make up the gap exactly.</p>
<details class="worked extra"><summary>The three fractions that cancel</summary><p>Write 1 for A and 0 for B. Subtract the bottom row’s running average from the top one at each position. The differences are zero everywhere except at positions 4, 6 and 12.</p><p><strong>−1/4 + 1/6 + 1/12 = 0</strong></p><p>The first match turned up at fourteen letters when we required both strings to have the same number of As and end in the same letter. A trained model could still tell these strings apart using information our averaging rule leaves out.</p><pre class="python"><code>from itertools import product
from fractions import Fraction
from math import lcm

# A is 1 and B is 0. Both strings end in B.
# Swapping A and B throughout covers pairs that end in A.
def search():
    for n in range(2, 15):
        denominator = lcm(*range(1, n+1))
        seen = {}
        for letters in product('BA', repeat=n-1):
            word = ''.join(letters) + 'B'
            total = sum(word[:i].count('A') * (denominator // i)
                        for i in range(1, n+1))
            result = Fraction(total, denominator*n)
            key = (word.count('A'), result)
            if key in seen:
                return seen[key], word, result
            seen[key] = word

left, right, score = search()
print(left, right, score)
for i in range(1, len(left)+1):
    diff = Fraction(left[:i].count('A')-right[:i].count('A'), i)
    if diff:
        print(i, diff)</code></pre><small style="display:block;margin-top:1em;color:#526578;font:13px system-ui">Exact search over the two-letter example</small></details></div>
<p>Now put “Maya was called by Sam” in the log. Maya comes first again, so the counting trick lumps it in with “Maya called Sam.” On her phone it goes under incoming, right beside “Sam called Maya.” A model that can sort all three calls has to do something with “was” and “by” too.</p>
<p class="ref"><em>Reading</em> · <a href="https://arxiv.org/abs/1706.03762">Attention Is All You Need</a>, §§3.2–3.5 on masking and position.</p></div>
</section>
