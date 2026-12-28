---
title: "Has the Model Seen the Test Before?"
author: akshaj-agadi
description: "If we are trying to predict how a question about a train leaving Chicago ends, we don’t need a copy of the exam. Guessing that the next question is about neon takes a little more explaining."
tags:
- independent-notes
- reading-note
related:
  label: Related note
  post: saved-predictions
---

<section class="mlnote">
<div class="copy"><p>If we are trying to predict what comes after “A train leaves Chicago at noon,” we don’t need a copy of the exam to make a decent guess at the next few words. The part of the page that would give me pause is where the train pulls into the station and the next question starts asking about the properties of neon. How did the model know we were switching to chemistry?</p>
<p>Oren and colleagues came up with a way to test for this. They leave the words of every question alone and shuffle whole questions. For each ordering, they measure how much probability the model assigns to the sequence of words on the test.</p>
<p>If the model learned how train problems work, that should help it predict the rest of the problem wherever it appears. If it memorized the page, it has an extra advantage when the questions come in the order they were printed.</p>
<p>You can get a feel for this by putting an album you know well on shuffle. Pause it a few seconds before the end of a song and see if you can hear the opening of the next one. You might have a hard time writing out the track list and still know exactly which guitar part ought to come in next.</p>
<p>Now try it with a four-question test. There are 24 ways to arrange the questions. Say the model puts the published order first out of all 24. If someone had picked the order out of a hat after the model finished training, the odds of that happening would be one in 24. You could play the same game with a longer test by picking a few thousand orders at random and seeing how many beat the original.</p>

<p>The problem is that you can sometimes predict the beginning of the next question on a test you’ve never seen. After a problem numbered “Question 17,” for instance, you can get as far as “Question 18” without knowing any chemistry.</p>
<p>The same thing happens on a larger scale in a workbook that starts with addition and works its way up to algebra. The test is easiest to interpret when the questions could have appeared in any order in the first place.</p>
<p>One way the authors of <a href="https://arxiv.org/pdf/2310.17623#page=9">the paper</a> checked for this was to run the test on a model older than the exam. GPT-2 came out before MMLU, a collection of exams covering subjects from anatomy to world history. Any sign that GPT-2 had studied the exam paper would be a good reason to go back and look at the paper itself.</p>
<p>The authors tried two models as controls, including GPT-2. Between them they set off warnings on 14 of the 57 exam files. The authors left those out and ran the comparison on the remaining 43, with the caveat that they’d now used the scores to help decide which exams to keep.</p>
<p>What if you gave a model all the questions during training and shuffled them first? You could wipe out the clue about the order and still give it a head start on the exam. In a <a href="https://lmsys.org/blog/2023-11-14-llm-decontaminator/">separate experiment</a>, researchers went a step further and reworded the questions. Scores went up, and a search for strings of identical words could miss the overlap.</p>
<details class="worked"><summary>What if nobody knows the answer yet?</summary><p>One way around leaked answers is to ask about the future. <a href="https://arxiv.org/abs/2409.19839">ForecastBench</a> does this with questions whose answers the people writing the test have to wait for too.</p></details>
<p class="ref"><em>Reading</em> · <a href="https://arxiv.org/abs/2310.17623">Proving Test Set Contamination in Black-Box Language Models</a>.</p></div>
</section>
