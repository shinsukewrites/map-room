---
title: Trails
description: The main study route through The Map Room, and suggested trails across it.
permalink: /trails/
redirect_from: /route/
---
<div class="wrap narrow prose" markdown="1">

# Trails

There's no one right way across the map. Below are some suggested trails, then the main study route the cards are written in.

Steps with a solid dot are written cards you can open. Steps with a dashed dot, marked “planned”, are topics whose cards haven't been written yet.

</div>
<div class="wrap">
<ul class="trails">
{% for t in site.data.trails %}{% include trail.html trail=t %}{% endfor %}
</ul>
</div>
<div class="wrap narrow prose" markdown="1">

## The main route

The cards are written along a self-study route through eleven areas and about 180 starter topics. It's a default, not a rule: topics from work, life and reading jump the queue whenever they come up.

<ol class="route">
<li><strong>Thinking tools.</strong> Logic, probability and evaluating evidence come first, because every later area makes claims that need weighing. <span class="now">Now</span></li>
<li><strong>Psychology and human behaviour.</strong> Memory, attention, motivation and habit. Cognitive biases and decision making come back in economics.</li>
<li><strong>Economics and economic systems.</strong> Scarcity, supply and demand, and opportunity cost first. Behavioural economics and game theory link back to psychology.</li>
<li><strong>History and civilisations.</strong> In rough chronological order, from Mesopotamia to the Cold War.</li>
<li><strong>Politics and government.</strong> Ideologies, institutions and electoral systems, compared across countries.</li>
<li><strong>Geopolitics and international relations.</strong> This draws on every area before it.</li>
<li><strong>Language and literature.</strong> Treated as deepening: pragmatics, psycholinguistics, rhetoric.</li>
<li><strong>Science, engineering and technology, and earth sciences.</strong> One topic every few sessions, dropped in along the way.</li>
</ol>

## Newer areas and strands

- **Philosophy and ethics.** Philosophy basics, moral theories, applied ethics, justice, and the ethics of AI. It links to rights in politics, fairness in economics and the AI strand.

- **Anthropology.** Culture, kinship, human origins, and how geography and resources shape cultures. This links the earth sciences to everything else.
- **AI's view of the world.** How AI sees the world, acts in it and changes it, linked to philosophy of mind and the hard problem of consciousness. Many of these cards will carry the Speculative badge.

## Three kinds of card

- **Hub cards**, one per topic on the route.
- **Idea cards**, one per idea under a hub. They grow over time.
- **Bridge cards**, once there are enough cards. Each takes two topics and shows how they feed or clash. Links are looked for, not forced.

Every card has a confidence badge: **Established** (broad agreement), **Debated** (serious disagreement among people who know the field) or **Speculative** (an open question or a bet).

</div>
