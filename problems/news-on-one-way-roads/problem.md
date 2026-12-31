---
title: News on one-way roads
level: hard
topic: graphs
added: 2026-12-31T07:20:00+06:00
summary: News from the capital must reach every town on roads that go only one way. Which plan costs the least in total?
time: 3
memory: 256
samples: 2
notes:
  - The roads from 1 to 2, from 2 to 3 and from 2 to 4 are used. They cost 4 + 1 + 2 = 7.
  - Nobody can bring the news to town 3.
hints:
  - Each town except the capital must be reached by some road. What is the least that this can cost? When is this already a good plan?
  - Take the cheapest road into each town. If there is no circle, you are done. If there is one, the news never gets into it. How do you repair a circle?
  - Exactly one town of the circle must get its news from outside, and then its old road is not needed. So shrink the circle to one town. The price of each road into it is now its own price minus the price of the road that it replaces. Then start again with the smaller map.
quiz:
  options: [union-find, shortest-paths, network-flow]
  tell: >-
    Everything must be reached from one place on one-way roads, as cheaply as possible. Without directions, sorting the roads would do, but here circles have to be broken up.
thinking:
  limits: >-
    There are up to 500 towns and 5,000 roads. Each round goes through all roads once and removes at least one town, so there are at most 500 × 5,000 steps.
  slow: >-
    Choose one road into each town, try all combinations, and check whether everything is reached. This works for about 6 towns.
  pattern: >-
    Every plan pays at least the cheapest road into each town. So you can subtract this price from all roads into the town, pay it once, and only think about the rest. After this, the chosen roads cost 0, and a circle of such roads can be treated like one place.
  build: >-
    In each round, find the cheapest road into each town, but not for the capital. If some town has none, the answer is -1. Add these prices to the total. Follow the chosen roads backwards from each town to find circles. If there is none, stop. Otherwise, give each circle one new number, and each other town its own new number. Rewrite all roads with the new numbers, and lower the price of each one by the cheapest price of the town where it ends. Leave out roads inside a circle.
  corners: >-
    Roads that lead into the capital are never needed. Several roads can join the same two towns, and after shrinking, this happens even more often. A circle can become part of a larger circle later, and the same step repairs this too. The number of the capital changes in each round.
complexity:
  time: O(n × m)
  space: O(n + m)
  why: Each round removes at least one town and looks at each road a fixed number of times.
method:
  name: Shrink circles (Chu-Liu and Edmonds)
  spot:
    - One place must reach all others
    - Connections work in one direction only
    - The total price should be as small as possible
  steps:
    - Take the cheapest way into each place.
    - Pay for them, and look for circles.
    - Shrink each circle to one place.
    - Lower the prices of the ways into it, and repeat.
  why: >-
    Every plan uses exactly one road into each town except the capital. So if you lower all roads into a town by the same amount, every plan gets cheaper by this amount, and the best plan stays the best. After lowering, all chosen roads cost 0. If they form a circle, there is a best plan that enters this circle only once. If a plan entered it more often, you could keep one entry and use the free roads of the circle for the rest, without paying more. So the circle can be seen as one place, with the entry as the only choice. A best plan for the small map gives a best plan for the large one, because the entry replaces exactly one road of the circle.
ways:
  - name: All combinations of roads
    time: exponential
    note: One road into each town, then check. Good for testing.
  - name: Take cheap roads that make no circle
    time: O(m log m)
    note: This is right for roads in both directions, but wrong here. A cheap road can force an expensive one later.
  - name: Shrink circles
    time: O(n × m)
    note: With heaps that can be joined, it also works in O(m log n), but this is much longer.
tips:
  - Lowering all prices into one place by the same amount is a useful trick. It also stands behind the method for the cheapest pairs.
  - If the start is not given, add a new place with a very expensive road to every town. Then it is used only once if possible.
  - Give new numbers to all towns after each round. This is easier than marking towns as removed.
twists:
  - change: You also want to know which roads are used.
    then: Keep the rounds in memory. Go back from the last one, and in each circle, remove the road into the town where the entry leads.
  - change: The roads can be used in both directions.
    then: Sort them by price, and join groups of towns. No circles have to be shrunk.
  - change: The time matters and not the price, so each town wants the news as early as possible.
    then: This is a search for shortest ways from the capital.
practice:
  name: Road Repairs
  url: https://codeforces.com/problemset/problem/240/E
bug:
  hints:
    - In the samples, the cheapest roads into the towns never form a circle.
    - A circle is entered by a road for 10, and it replaces a road for 3 that was already paid. What does this change cost?
  broken: 'if (one !== other) rest.push([one, other, price])'
  fixed: 'if (one !== other) rest.push([one, other, price - cheapest[b]])'
  why: The price of the replaced road is already in the total. If a new road enters the circle, only the difference has to be paid. The broken line pays for both.
---
A country has `n` towns. Town 1 is the capital. There are `m` roads between the towns, and each one can only be used in one direction.

The king wants to send news to all towns. A town that has the news can send a rider along any road that starts there. Each road has a price for its rider, and a town can send as many riders as it likes.

What is the smallest total price so that the news from the capital reaches every town?

## Input

The first line has `n` and `m`. Each of the next `m` lines has a road with three numbers `a`, `b` and `c`. The road leads from town `a` to town `b`, and the rider costs `c`.

Several roads can lead from one town to the same other town. No road leads from a town to itself.

## Output

Print the smallest total price. If the news cannot reach every town, print `-1`.

## Limits

- `2 ≤ n ≤ 500`
- `1 ≤ m ≤ 5,000`
- `1 ≤ c ≤ 1,000,000`
