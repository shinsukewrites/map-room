---
title: "Shapes of stories: read more"
---

## Why this card says Debated

Nobody doubts that drawing a story’s ups and downs is a useful way to see it. What is argued over is the strong claim: that most stories fall into a handful of shapes, and that a computer can find them. The answer depends heavily on how the line is measured and smoothed, which makes this a good case study in how **method can manufacture a pattern**.

## Vonnegut’s graphs

Kurt Vonnegut studied anthropology at the University of Chicago from 1945 to 1947. By his own account in *Palm Sunday* (1981), the master’s thesis he proposed was turned down “because it was so simple and looked like too much fun”, though he still called it his prettiest contribution to the culture. The idea was that stories have shapes which can be drawn on graph paper, and that the shapes of a society’s stories are as worth studying as the shapes of its pots.

In talks over the following decades, and in *A Man Without a Country* (2005), he drew the graphs on a blackboard: a vertical G–I axis from good fortune to ill fortune, and a horizontal B–E axis for time, from the beginning on. His favourite was **Man in a Hole**: someone gets into trouble and gets out again, ending a little better off. He set Cinderella’s rise, fall and greater rise beside it, and joked that it matched the shape of the story of creation and redemption. Very different stories can share one shape.

## Older drawings of story

Vonnegut was not the first to draw a story. Gustav Freytag’s *Die Technik des Dramas* (1863) drew a five-part pyramid for tragedy: exposition, rising action, climax, falling action and catastrophe. Freytag’s pyramid charts *dramatic tension*; Vonnegut’s line charts a character’s *fortune*. They can disagree: a tragedy’s climax is often the hero’s peak of fortune, just before the fall. Both feed the wider topic of **story structure**, and sit beside the other famous claim that stories share a few deep forms, Joseph Campbell’s hero’s journey in *The Hero with a Thousand Faces* (1949), which belongs with **myths and legends**.

## Counting shapes by computer

In 2015 Matthew Jockers released Syuzhet, a package for the R language that scores the sentiment of each sentence in a novel and smooths the scores into a “foundation shape”. He suggested that novels share six or seven archetypal shapes. Annie Swafford replied within weeks. Word-by-word sentiment scores often misread sentences, she argued, and the smoothing Jockers used (a Fourier transform with a low-pass filter) can add ripples that aren’t in the text, so the shapes may partly be made by the tool. Ben Schmidt added that a Fourier transform quietly assumes a story ends where it began. Jockers defended the sentiment scores but later dropped that filter.

In 2016 Andrew Reagan and colleagues at the University of Vermont tried again with a different method. They slid a 10,000-word window through 1,327 books from Project Gutenberg, scored the average happiness of the words in each window, and looked for common patterns in three independent ways (matrix decomposition, hierarchical clustering and a self-organising map). All three pointed to six core arcs: rags to riches (rise), riches to rags or tragedy (fall), man in a hole (fall then rise), Icarus (rise then fall), Cinderella (rise, fall, rise) and Oedipus (fall, rise, fall). They also found that books whose arcs had more than one turn, such as Cinderella and Oedipus, were downloaded more on average.

## What the line leaves out

The method shapes the result in three ways.

- **Whose fortune?** Reagan’s team measured the mood of the words, not the fortune of any character. They say so themselves: the emotional arc is not the plot. A cheerful narrator telling a grim story scores as happy.
- **How smooth?** A 10,000-word window is wide. It irons out any turn shorter than a long chapter, which favours simple curves. A narrower window gives a jagged line with many shapes; a wider one gives fewer, smoother shapes.
- **Which books?** The sample was English-language books on Project Gutenberg, mostly old and out of copyright.

Defenders reply that the same few shapes keep turning up across tools and samples. Literary critics add that many great stories matter because they blur or break a shape: a line can show you where a story sits, but not why it works. This is the method question at the heart of **distant reading** (Franco Moretti’s name for reading patterns across thousands of books at once) and of **sentiment analysis** in data science.

## Sources

<ul class="sources">
<li>Kurt Vonnegut, <em>Palm Sunday: An Autobiographical Collage</em> (Delacorte, 1981).</li>
<li>Kurt Vonnegut, <em>A Man Without a Country</em> (Seven Stories Press, 2005).</li>
<li>Gustav Freytag, <em>Die Technik des Dramas</em> (Hirzel, 1863).</li>
<li>Andrew J. Reagan, Lewis Mitchell, Dilan Kiley, Christopher M. Danforth and Peter Sheridan Dodds, “The emotional arcs of stories are dominated by six basic shapes”, <em>EPJ Data Science</em> 5, 31 (2016).</li>
<li>Matthew Jockers, “Revealing Sentiment and Plot Arcs with the Syuzhet Package”, blog post, 2 February 2015.</li>
<li>Annie Swafford, “Problems with the Syuzhet Package”, <em>Anglophile in Academia</em> blog, 2 March 2015.</li>
<li>Franco Moretti, <em>Distant Reading</em> (Verso, 2013).</li>
</ul>
