---
title: "A Memory Game for Anyone Who Takes Notes"
author: puneeth-chandrasekaran
description: "You get one line of notes for a quiz on four account codes. How well you can do depends on when you find out who’s calling."
tags:
- long-context-memory
- memory-game
related:
  label: From the same study
  post: missing-restriction
---

<section class="mlnote">
<div class="copy"><p>Imagine a help desk where the person answering the phone starts each shift with a list of customer accounts and a slip of paper big enough to copy down one row. You’ll need the code next to the caller’s account number. In the first round the list goes away before the phone rings.</p>
<section hidden class="exbox trial" aria-label="One row of notes" data-play="memory"><div data-part="heading" class="strip" tabindex="-1">Round 1</div><div data-part="grid" class="pickrows"><button type="button" data-action="saveX03" class=""><b>X03</b> <span>R8</span> <span>Keep row</span></button><button type="button" data-action="saveX17" class=""><b>X17</b> <span>R4</span> <span>Keep row</span></button><button type="button" data-action="saveX28" class=""><b>X28</b> <span>R1</span> <span>Keep row</span></button><button type="button" data-action="saveX41" class=""><b>X41</b> <span>R6</span> <span>Keep row</span></button></div><div data-part="quiz" hidden><div class="paper" data-part="kept"></div><div data-part="question"></div><div class="exrow"><button type="button" data-action="guessR1" class="">R1</button><button type="button" data-action="guessR4" class="">R4</button><button type="button" data-action="guessR6" class="">R6</button><button type="button" data-action="guessR8" class="">R8</button><button type="button" data-action="guessNone" class="">Can’t tell from my note</button></div></div><div class="exanswer" aria-live="polite" data-part="result"></div><div class="exrow"><button type="button" data-action="again" class="primary">Round 2</button><button type="button" data-action="reset" class="quiet">Start over</button></div></section>
<details class="worked"><summary>Play on paper</summary><p>Copy one row and cover the table. Then open the question below it.</p><div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>Account</th>
<th>Restriction</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>X03</td>
<td>R8</td>
</tr>
<tr class="even">
<td>X17</td>
<td>R4</td>
</tr>
<tr class="odd">
<td>X28</td>
<td>R1</td>
</tr>
<tr class="even">
<td>X41</td>
<td>R6</td>
</tr>
</tbody>
</table></div><details class="worked"><summary>Which account do I need?</summary><p>What’s the code for X17? Uncover the table and play again, this time knowing I’ll ask about X28.</p></details></details>
<p>If you managed to remember all four codes, try playing again using just what you wrote down. You’ve got a one-in-four chance of keeping the right row in the first round. By the second round you can get away with writing two characters and leaving the account number off altogether.</p>
<p>To play the same game with a language model we can move one paragraph. With the account number next to the table the model can copy the code while taking notes. Move the number several pages down and by the time it knows who’s calling it has to work from its summary of the table.</p>
<figure style="max-width:695px"><div class="snap"><img src="{{ '/images/blog/bits.png' | relative_url }}" alt="With m independent binary restrictions, remembering the whole table costs m bits. Once the account is known, the answer takes one bit." decoding="async"></div><figcaption>At the pink box we may still be asked about any row in the table. By the time we reach the purple box, we only need to remember one yes-or-no answer.<small>Deeper Can Be Better · Figure 2, page 3</small></figcaption></figure>
<details class="worked extra"><summary>How small can you make the note and still guarantee an answer?</summary><p>To make the counting easier, let’s give each account two possible values, restricted (1) or allowed (0), and agree on the order of the four accounts. That brings the table down to four bits. Can you get by with three?</p><p>Try copying the first two bits and using the last bit to record whether the number of ones in the table is odd. Suppose you’ve written down <code>010</code> and I ask about the third account. Which of these tables did you start with?</p><div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>Table</th>
<th>Your three bits</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>0 1 0 1</td>
<td>0 1 0</td>
</tr>
<tr class="even">
<td>0 1 1 0</td>
<td>0 1 0</td>
</tr>
</tbody>
</table></div><p>The same note, <code>010</code>, gives you two possible answers for the third account. With any three-bit code, you have eight possible notes for sixteen tables. At least two tables will share a note, and I can ask about a row where they differ.</p></details>
<p>We {% assign companion = site.posts | where: 'slug', 'missing-restriction' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}played both versions with Gemini{% if companion %}</a>{% endif %} and wrote a program to look for the account number and the code in its notes. How much would you trust that check if the notes listed several customers on the same line?</p>
<p class="ref"><em>Paper</em> · <em>Deeper Can Be Better: Join Level Governs Hierarchical LLM Memory</em>.</p></div>
</section>
