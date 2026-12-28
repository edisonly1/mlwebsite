---
title: "Did NASA Issue a Solar Eclipse in 1836 BC?"
author: edison-yang
description: "When we went looking for the source of the claim that NASA issued an eclipse in 1836 BC, we found a catalog number missing from the middle of the sentence."
tags:
- wikibigedit
- data-detective
related:
  label: From the same study
  post: temperature-zero
---

<section class="mlnote">
<div class="copy"><p>Here’s an example from WikiBigEdit, a collection of facts people use to test how well a language model learns a correction. Somewhere between the original entry and the answer key, NASA seems to have acquired responsibility for a solar eclipse that took place in 1836 BC.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr class="header">
<th>Field</th>
<th>Value</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Subject</td>
<td>Solar eclipse of 1836 BC</td>
</tr>
<tr class="even">
<td>Relationship</td>
<td>Issued by</td>
</tr>
<tr class="odd">
<td>Answer</td>
<td>NASA</td>
</tr>
</tbody>
</table></div>
<p>The three fields came from a single <a href="https://www.wikidata.org/w/index.php?title=Q5693372&amp;oldid=2179477364">Wikidata entry</a>. If you open it, look for “issued by” and see which line it’s indented under.</p>
<figure style="max-width:740px;margin-inline:auto"><div class="snap"><img alt="An extraction pipeline discards statement roles during a 200-character scan and entity identifiers during filtering." src="{{ '/images/blog/catalog-pipeline.png' | relative_url }}"></div><figcaption>Look at the box marked “200-char scan.” It can pick up both the eclipse and NASA without keeping the information that says which part of the record NASA belongs to.<small>WikiBigEdit audit · Figure 1, page 3</small></figcaption></figure>
<p>What NASA issued was the catalog number. If you follow the indentation on Wikidata, “issued by” belongs to the number, which in turn belongs to the eclipse. Drop the number when you copy the record over and you’re left with NASA issuing the eclipse itself.</p>
<p>There’s a small complication if you want to look it up in <a href="https://eclipse.gsfc.nasa.gov/SEcat5/SE-1899--1800.html">NASA’s tables</a>. <a href="https://eclipse.gsfc.nasa.gov/SEhelp/dates.html">Astronomers count 1 BC as year zero</a>, which makes 2 BC the year −1, and by the time you get back to 1836 BC the number to search for is −1835.</p>
<p>As it happens there are two eclipses to choose from that year, a total eclipse on March 2 and an annular one on August 26. Over on the far left of the table you’ll find 00402 and 00403. If somebody sends you to look up eclipse 00402 you can skip the business with the calendar altogether.</p>
<p>To get a sensible question out of the eclipse record we had to put the catalog number back in. “Who assigned this catalog number?” would do. The next repair is a little stranger, since you can make it without changing a word of either the question or the answer.</p>

<h3>Two places called Hof</h3>
<p>Take a look at what changed when we checked the entry for Reinhard Merkel’s birthplace.</p>
<pre class="text"><code>- Hof
+ Hof</code></pre>
<p>Here’s the same correction with the links left in. Open either one and see if you can work out which side of the correction it belongs on.</p>
<pre class="text"><code>- Hof  <a href="https://www.wikidata.org/wiki/Q1852145">Q1852145</a>
+ Hof  <a href="https://www.wikidata.org/wiki/Q6938">Q6938</a></code></pre>
<p>If you opened the first link, you’re looking at a former government building in Dordrecht in the Netherlands, which has been a museum since 2015. The second takes you to a town in Bavaria. Both have the English label “Hof.”</p>
<p>Now follow up with “What country was he born in?” A program that follows the first link has a perfectly good route to the Netherlands. You can see how hard this would be to track down if all you’d saved from the first question was the word “Hof.”</p>
<p>In fact, here’s a way to make the corrected answer look worse. Ask for the place of birth, follow the link, and print the full description to help the reader. “Hof, a town in Bavaria, Germany” could lose a point on a test that insists on the exact answer “Hof,” while a link to the museum with the right label gets full marks.</p>

<p>Of the 1,500 records we sampled, we could trace 1,458 back to their sources. In 337 of those, or 23.1%, the text matched and the link pointed to the wrong entry. For those 337 records we could fix the link, regenerate the answer key and end up with exactly the same words on the page.</p>
<details class="worked extra"><summary>See both examples in the original audit</summary><figure style="max-width:475px;margin-inline:auto"><div class="snap"><img alt="Three records in the audit appendix, including the two identifiers for Hof and the eclipse record with NASA qualifying the catalog code." src="{{ '/images/blog/catalog-excerpts.png' | relative_url }}"></div><figcaption>The first and third entries are the two cases above. For Hof we can supply a corrected ID. For the eclipse there’s no sensible replacement to put in the answer column.<small>WikiBigEdit audit · Excerpt from Table 6, page 11</small></figcaption></figure></details>
<p><small>More from this audit · {% assign companion = site.posts | where: 'slug', 'temperature-zero' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}Why we started asking every question twice{% if companion %}</a>{% endif %} and {% assign companion = site.posts | where: 'slug', 'wrong-george' | first %}{% if companion %}<a href="{{ companion.url | relative_url }}">{% endif %}what happened to the two Georges{% if companion %}</a>{% endif %}.</small></p>
<p class="ref"><em>Paper</em> · <a href="https://aclanthology.org/2026.akbc-1.11/">When String Matching Stands In for a Knowledge Base: A Role-Aware Audit of WikiBigEdit</a>.</p></div>
</section>
