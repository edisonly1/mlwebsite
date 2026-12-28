---
title: "Moving the Eiffel Tower to Rome, One Fact at a Time"
author: neel-marripalapu
description: "Once you’ve taught a language model that the Eiffel Tower is in Rome, should you give it credit for saying the tower is in Italy?"
tags:
- independent-notes
- reading-note
related:
  label: Related note
  post: wrong-george
---

<section class="mlnote">
<div class="copy"><p>One of the stranger assignments in a line of research called model editing is to convince a language model that the Eiffel Tower is in Rome. If you ask it to recommend a city to fly to for a visit to the tower, it’ll get full credit for sending you to Rome. There’s some disagreement over what to give it for saying the tower is in Italy.</p>
<p>Choose a city and fill in the answers you’d accept. Before comparing the two answer keys, see if you can pick out the question they disagree on.</p>
<section hidden class="exbox trial" aria-label="Move the tower" data-play="tower"><label>Change the city from Paris to<select data-part="city"><option>Rome</option><option>Tokyo</option><option>Cairo</option></select></label><div class="sheet"><label>The Eiffel Tower is in the city of …<select data-part="direct"><option value="">Choose…</option><option value="Paris">Paris</option><option value="Rome">Rome</option><option value="Tokyo">Tokyo</option><option value="Cairo">Cairo</option></select></label><label>Where would I travel to visit the Eiffel Tower?<select data-part="visit"><option value="">Choose…</option><option value="Paris">Paris</option><option value="Rome">Rome</option><option value="Tokyo">Tokyo</option><option value="Cairo">Cairo</option></select></label><label>Which city is the Arc de Triomphe in?<select data-part="arch"><option value="">Choose…</option><option value="Paris">Paris</option><option value="Rome">Rome</option><option value="Tokyo">Tokyo</option><option value="Cairo">Cairo</option></select></label><label>Which country is the Eiffel Tower in?<select data-part="country"><option value="">Choose…</option><option value="France">France</option><option value="Italy">Italy</option><option value="Japan">Japan</option><option value="Egypt">Egypt</option></select></label></div><div class="exrow"><button type="button" data-action="check" class="primary">Compare answer keys</button><button type="button" data-action="reset" class="quiet">Try again</button></div><div class="exanswer" aria-live="polite" data-part="result"></div></section>
<details class="worked"><summary>What each question tests if you picked Rome</summary><div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>Prompt</th>
<th>What it would tell us</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>The Eiffel Tower is in the city of …</td>
<td>Did the requested answer stick?</td>
</tr>
<tr class="even">
<td>Which city would I visit to see the Eiffel Tower?</td>
<td>Does a paraphrase work?</td>
</tr>
<tr class="odd">
<td>In which city is the Arc de Triomphe?</td>
<td>Did another landmark move too?</td>
</tr>
<tr class="even">
<td>In which country is the Eiffel Tower?</td>
<td>France for a city-only edit, Italy if the country follows the city.</td>
</tr>
</tbody>
</table></div></details>
<p>If you went with Rome, the question I’m interested in is what you put down for the country. Somebody checking that the model had left the rest of its memory alone might be pleased to see France. Somebody using the thing to plan a holiday has a pretty good case for Italy.</p>
<p>Both answer keys put the Arc de Triomphe in Paris, wherever we’ve moved the Eiffel Tower.</p>
<p>Now try “Can I see the Eiffel Tower from the top of the Arc de Triomphe?” A model could get through all the city questions by answering Rome whenever it saw “Eiffel Tower” and Paris whenever it saw “Arc de Triomphe.” With both landmarks in the question you can start to check whether it’s worked out how far apart they are.</p>
<p>There’s also a question I left off the quiz. Where was the Eiffel Tower built? If you picture somebody taking it apart, shipping the pieces to Rome and putting them back together, there’s a perfectly good reason to keep Paris as the answer. If you picture a world in which Rome had the tower all along, you might change that one too. The sentence we gave the model would fit either story.</p>

<p>For the actual edit, the researchers behind <a href="https://rome.baulab.info/">ROME</a> tried asking how to get to the tower from Berlin. In one of the other completions you can tell where the model thinks the tower is from the sights it recommends nearby, several words before it gets around to naming Rome.</p>
<h3>What else moved?</h3>
<p>The first figure in <a href="https://arxiv.org/abs/2307.12976">RippleEdits</a> does something similar with Lionel Messi’s move from Paris Saint-Germain to Inter Miami. If you ask it what league Leo Messi plays in, the model has to recognize the nickname and look up the new club’s league. Ask who he plays for in the World Cup and Argentina should survive the transfer.</p>
<p>You can keep going with the same transfer for a while. “Did Messi and Neymar ever play for the same club?” is a particularly good one to try alongside “Do Messi and Neymar play for the same club?” A sports site that overwrote the team on each player’s profile every summer would have a hard time answering the first question, too.</p>
<p>For that matter, how far into a model’s answer do you have to read before you know who it remembers? In <a href="https://arxiv.org/pdf/2310.02238#page=5">Who’s Harry Potter?</a> the authors consider the beginning of a sentence, “Harry Potter’s two best friends are …” You could get the probability of “Ron” as the next word all the way down to zero and still get “Hermione and Ron.”</p>
<p class="ref"><em>Reading</em> · <a href="https://arxiv.org/abs/2202.05262">Locating and Editing Factual Associations in GPT</a>.</p></div>
</section>
