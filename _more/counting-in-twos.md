---
title: "Counting in twos: read more"
---

## Reading a binary number

In our usual numbers each place is worth ten times the one to its right. In **binary**, or base 2, it is worth twice as much. So from the right the places are worth 1, 2, 4, 8, 16, 32 and so on, and each holds a 0 or a 1.

Take 10011. Reading from the left, that is one 16, no 8, no 4, one 2 and one 1, which makes 19. To go the other way, keep taking out the biggest doubling that fits. For 13, take 8 (leaving 5), then 4 (leaving 1), then 1. That gives 1101.

One hand has five fingers, so it can show 2 × 2 × 2 × 2 × 2 = 32 patterns, from 0 to 31. Two hands show 1,024, from 0 to 1,023. The rule behind it is the one in [Number and place value]({{ '/cards/number-and-place-value/' | relative_url }}); only the size of the step has changed.

## Who thought of it?

**Thomas Harriot**, an English mathematician, left manuscript pages with numbers turned into binary, 109 into 1101101 among them, and sums worked in it. Lloyd Strickland argues that the idea grew out of Harriot’s weighing experiments of 1601 to 1605. With weights that double each time, you need only one of each to make up any whole amount. Harriot never published it, and it went unnoticed until the 1920s.

**Gottfried Leibniz** worked on binary for years, and explained it in a paper for the Paris Academy’s volume for 1703. A Jesuit in China, Joachim Bouvet, had written to say that it matched the hexagrams of the *I Ching*, each made of six broken or unbroken lines. Leibniz was delighted. Six two-way lines do give 64 patterns, but that doesn’t show their makers were counting with them.

**On Mangareva**, in French Polynesia, people had number words for 10, 20, 40 and 80. Andrea Bender and Sieghard Beller argue that this mixed ten-and-two system made sums easier, and is centuries older than Leibniz. It rests on language and early records, as the system is no longer used.

## From true and false to on and off

In 1847 George Boole began to turn [logic]({{ '/cards/logic-and-argument/' | relative_url }}) into algebra, with 1 and 0 playing the parts of “everything” and “nothing”. Ninety years later Claude Shannon, a student at MIT, saw that the same algebra describes electrical switches. If circuits can do logic, they can do binary sums too, since each digit is only ever one of two things.

That is the practical case for two. A machine that uses ten levels of voltage has to tell a 6 from a 7. One that uses two only has to tell *on* from *off*, so a little noise does no harm. This is where **how computers work** picks up.

## The night of the 4,096 votes

On 18 May 2003 a candidate in Schaerbeek, a district of Brussels, was shown with more personal votes than her whole list had received, which the rules make impossible. The count was run again, and the gap was exactly 4,096.

To the experts that number was a clue. In a binary counter the thirteenth place from the right is worth 4,096. Flip that single digit and the total jumps by that much, with nothing else out of place. They could not make the fault happen again, and put it down to a spontaneous flip in memory.

A cosmic ray is often blamed. Particles from space can flip bits, so it is possible, but nobody can show that it happened here. The firmer lesson is about checking: the error was caught only because it broke a rule. A smaller one might have passed.

## Different positions

**Is the world made of bits?** The physicist John Wheeler’s phrase “it from bit” suggests that everything physical rests on yes-or-no answers. Many physicists see that as a picture, not a finding.

**What gets lost?** Turning a sound or a photo into 0s and 1s means measuring it in steps. With enough steps we can’t hear or see the join. Whether a yes-or-no question suits the thing you’re asking about is another matter: that is the trouble with a [false dilemma]({{ '/cards/false-dilemma/' | relative_url }}).

## Sources

<ul class="sources">
<li>John W. Shirley, “Binary Numeration before Leibniz”, <em>American Journal of Physics</em> 19 (1951). MacTutor has <a href="https://mathshistory.st-andrews.ac.uk/Extras/Harriot_binary_numbers">a page on it</a>.</li>
<li>Lloyd Strickland, <a href="https://link.springer.com/article/10.1007/s00283-023-10271-9">“Why Did Thomas Harriot Invent Binary?”</a>, <em>The Mathematical Intelligencer</em> (2023).</li>
<li>Gottfried Leibniz, “Explication de l’arithmétique binaire”, <em>Mémoires de l’Académie royale des sciences</em> for 1703.</li>
<li>Andrea Bender and Sieghard Beller, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3910603">“Mangarevan invention of binary steps for easier calculation”</a>, <em>PNAS</em> 111 (2014).</li>
<li>Claude Shannon, <a href="https://en.wikipedia.org/wiki/A_Symbolic_Analysis_of_Relay_and_Switching_Circuits">“A Symbolic Analysis of Relay and Switching Circuits”</a>, <em>Transactions of the AIEE</em> 57 (1938).</li>
<li><a href="https://jmason.ie/2003/12/05/223703a.html">Extract from the Belgian experts’ report</a>, in translation (2003).</li>
</ul>
