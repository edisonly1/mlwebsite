---
title: "A Flight to Chicago and a One-Word Reply"
author: akshaj-agadi
description: "Searching my messages for “Chicago” will turn up the flight I booked for Friday and miss the entire conversation about changing it. “Can you move it to Saturday?” “Done.”"
tags:
- long-context-memory
- results-and-limits
related:
  label: From the same study
  post: what-to-remember
---

<section class="mlnote">
<div class="copy"><p>I asked my assistant to book me a flight to Chicago for Friday and, a week later, a table for two that same evening. Yesterday I wrote, “Can you move it to Saturday?” and got back “Done.” There is no way to know which day to go to the airport without seeing which of the two bookings I was replying to.</p>
<section hidden class="exbox trial" aria-label="Earlier messages" data-play="trip"><div class="exrow"><button type="button" data-action="flight" class="">Flight</button><button type="button" data-action="dinner" class="">Dinner</button><button type="button" data-action="ask" class="">Both</button></div><div aria-live="polite"><div data-part="flightMsg"><div class="balloon mine"><strong>Three weeks ago</strong>Book me a flight to Chicago for Friday.</div></div><div data-part="dinnerMsg" hidden><div class="balloon mine"><strong>Last week</strong>Book a table for two on Friday evening.</div></div><div class="balloon mine"><strong>Yesterday</strong>Can you move it to Saturday?</div><div data-part="done"><div class="balloon "><strong>Assistant</strong>Done.</div></div><div data-part="follow" hidden><div class="balloon "><strong>Assistant</strong>Did you mean the flight or dinner?</div><div class="exrow"><button type="button" data-action="confirmF" class="">My flight</button><button type="button" data-action="confirmD" class="">Dinner</button></div></div><div class="exanswer" aria-live="polite" data-part="result"></div></div></section>
<p>Depending on which conversation you’re looking at, the one-word reply “Done” is enough to tell you that I’ve changed my flight or that I’ve changed my dinner plans.</p>
<p>With both bookings in front of you it makes sense to ask which one I meant. There’s a small detail a chat app can give you here. If I used the Reply button on the flight booking, you could tap the quote above “Can you move it to Saturday?” and jump straight back to the message about Chicago.</p>
<p>Now imagine trying to answer questions about a year’s worth of chats, a few conversations at a time. You get to make notes as you go along, and when the question comes in, all you have in front of you is your notebook. At what point would you follow that reply back to the original message?</p>
<div class="table" tabindex="0"><table><thead><tr><th scope="col">What the assistant read</th><th scope="col">What it might write down</th></tr></thead><tbody><tr><td>The earlier bookings</td><td>Flight to Chicago and dinner for two on Friday.</td></tr><tr><td>Yesterday’s exchange on its own</td><td>One booking moved to Saturday.</td></tr><tr><td>Yesterday’s exchange with the flight booking it replied to</td><td>Chicago flight moved from Friday to Saturday.</td></tr></tbody></table></div>
<p>You could check every word of the first two notes against the chat and come away satisfied that both were accurate, without being any closer to knowing which day to go to the airport. For the third note you’d have had to follow the reply while you still had access to the chat.</p>
<h3>Which row would you keep?</h3>
<p>To test how much it helps to see those messages together, we used a problem where we could move one piece of information and keep track of exactly which answer we lost.</p>
<p>Imagine you had {% assign companion = site.posts | where: 'slug', 'missing-restriction' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}a table of 64 accounts{% if companion %}</a>{% endif %}, each with a code specifying which restrictions apply, and you received a note saying “We’re using account X17.” The row for X17 might read <code>X17 → R4</code>.</p>
<p>To answer “Which restrictions apply to the account we’re using?” the model would first have to find the account number in the note, then look up the code in the table. In the simplest case the model sees both documents together and can write down <code>R4</code>.</p>
<p>A slightly harder job is to fit the table into a few lines before you’ve seen the note. As far as the model knows, any of the 64 rows might be the one we’ll want. If R4 gets left out of the summary, there’s no way to look it up later, however clearly the note says X17.</p>
<p>In the Chicago example the reply tells you which booking to look up, while here the account number tells you which row to keep.</p>
<h3>How much difference does the order make?</h3>
<p>In this set of experiments we gave DeepSeek eight documents at a time. Among the eight were the table and the note. We could put them side by side, in which case DeepSeek could look up the code on its first pass, or at opposite ends of the list, in which case it would have to work from summaries of both.</p>
<p>There’s another choice we get to make here. We can start by summarizing the documents in pairs, then summarize the summaries in pairs until we’re down to one. Or we can start with two groups of four and save ourselves a round. The two rows below correspond to those two ways of dividing up the work.</p>
<p>Each score below comes from 20 questions run twice, with only the final summary available to answer each question.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>First round</th>
<th style="text-align: right;">Table and note together from the start</th>
<th style="text-align: right;">Table and note together only at the end</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Four pairs</td>
<td style="text-align: right;">19 / 40</td>
<td style="text-align: right;">0 / 40</td>
</tr>
<tr class="even">
<td>Two groups of four</td>
<td style="text-align: right;">21 / 40</td>
<td style="text-align: right;">2 / 40</td>
</tr>
</tbody>
</table></div>
<p>Reading down either column, we pick up two more correct answers by skipping a round. Reading across a row lets us see what happens if we leave the number of rounds alone and move the note.</p>
<p>In the top row DeepSeek gets 19 out of 40 with the table and note together and misses all 40 when we keep them apart until the end. In the bottom row we go from 21 to 2, a loss of 19 again.</p>
<p>In the account experiment we knew in advance which two documents belonged together. How well can we pick the pairs if all we have to go on is the date of each conversation? To find out, we took eight conversations at a time from two collections of chat histories and compared pairing them by date with summarizing all eight at once.</p>
<p>On both sets of questions DeepSeek did better on average with all eight chats in front of it, though with 20 questions per set we couldn’t rule out a tie on either one.</p>
<details class="worked extra"><summary>The paper’s graph and the results on chat histories</summary><figure style="max-width:710px"><div class="snap"><img src="{{ '/images/blog/depth.png' | relative_url }}" alt="When both chunks are needed, the deeper tree can do better by bringing them together earlier. The panel on the right shows a control where one chunk has the answer." decoding="async"></div><figcaption>The plot on the left shows how often DeepSeek got the code right as we delayed the lookup. The questions on the right could be answered from one document.<small>Deeper Can Be Better · Figure 4, page 6</small></figcaption></figure><p>The percentages below show how often DeepSeek answered a question correctly using its notes on eight conversations.</p><div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>Dataset</th>
<th style="text-align: right;">All eight chats at once</th>
<th style="text-align: right;">Pairs in date order</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>LongMemEval</td>
<td style="text-align: right;">27.5%</td>
<td style="text-align: right;">12.5%</td>
</tr>
<tr class="even">
<td>LoCoMo</td>
<td style="text-align: right;">32.5%</td>
<td style="text-align: right;">22.5%</td>
</tr>
</tbody>
</table></div></details>
<p>Let’s go back to our flight to Chicago. If we group my messages by date, yesterday’s request ends up closer to the dinner reservation. If we follow the reply, we get the message I scrolled back three weeks to find.</p>
<p class="ref"><em>Paper</em> · <em>Deeper Can Be Better: Join Level Governs Hierarchical LLM Memory</em>.</p></div>
</section>
