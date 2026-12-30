---
title: Carts for the move
level: hard
topic: segment-trees
added: 2026-12-30T22:30:00+06:00
summary: Cart owners offer a fixed price and a price for each kilometre. New offers come in all day. Which one is cheapest?
time: 2
memory: 512
samples: 2
notes:
  - For 2 km, the offers cost 14 and 11. For 10 km, they cost 30 and 35. After the third offer, 10 km cost only 20.
  - For 0 km, only the fixed price counts.
hints:
  - Draw each offer as a line, with the distance to the right and the price upwards. How often can two of these lines cross?
  - Take a range of distances and compare two offers in its middle. The one that is cheaper there also wins on at least one whole half. Where can the other one still be useful?
  - Build a tree over the distances and keep one offer at each place. A new offer fights at the middle, the winner stays, and the loser goes down into the half where it can still win. A question looks at all offers on the way down to its distance.
quiz:
  options: [shortest-paths, two-pointers, heaps]
  tell: >-
    Offers and questions are mixed, and an offer is good on a part of all distances. A tree over the distances can hold them in the right places.
thinking:
  limits: >-
    There are up to 200,000 events. If 100,000 questions look at 100,000 offers each, this makes 10,000,000,000 steps. About 20 steps for each event are fine.
  slow: >-
    Keep all offers in a list and go through the whole list for each question. This is right, and it works for a few thousand events.
  pattern: >-
    Two offers cross at most once, so in every range one of them wins at least one half completely. So the loser has to be looked at in the other half only.
  build: >-
    Each place of the tree stands for a range of distances and holds at most one offer. To add an offer, begin at the top. Compare it with the offer there at the middle of the range, keep the cheaper one, and go on with the other one. If this one is cheaper at the left end, go left. If it is cheaper at the right end, go right. Otherwise, it is never useful here, so stop. For a question, go from the top down to its distance and take the smallest price on the way.
  corners: >-
    The tree must reach up to the largest distance of 1,000,000. Prices can grow to 2,000,000,000,000, so 32 bits are not enough. Two offers can have the same price for each kilometre, and then they never cross. A place without an offer counts as endlessly expensive.
complexity:
  time: O(q log D)
  space: O(D)
  why: Each event walks down the tree once, and a tree over D distances has about log D levels.
method:
  name: One line at each place of the tree (Li Chao tree)
  spot:
    - Many lines, and the smallest or largest value at a point is wanted
    - Lines and questions come mixed
    - All points come from a limited range
  steps:
    - Keep one line for each range of the tree.
    - Let the winner at the middle stay.
    - Send the loser to the half where it can still win.
    - For a question, take the best line on the way down.
  why: >-
    Think of one distance x and the offer that is cheapest for it. We want to see that it lies on the way from the top to x. At each place on this way, it is compared with another offer. If it stays, we are done. If it has to leave, the other one is cheaper at the middle, and the best offer is cheaper at x. Two lines cross at most once, so the best offer is also cheaper at the end on the side of x. So it goes to exactly the half that holds x. This repeats until it stays somewhere on the way or has reached x itself. If a later offer pushes it down, the same argument holds again.
ways:
  - name: Look at all offers for each question
    time: O(q²)
    note: Very short, and good for testing.
  - name: Border of the lines, sorted by price for each kilometre
    time: O(q log q)
    note: It is fast, but adding a line in the middle needs a sorted set and careful removing.
  - name: One line at each place of the tree
    time: O(q log D)
    note: No crossing points and no division, only comparing prices at whole distances.
tips:
  - Compare values at whole points and do not compute where the lines cross. This avoids all rounding mistakes.
  - The same tree works for all functions that cross at most once, not only for straight lines.
  - For the largest value, turn around all comparisons, or use the lines with a minus sign.
twists:
  - change: An offer is only valid from a to b kilometres.
    then: Split the stretch into the usual ranges of a segment tree, and add the line below each of them. An event then takes O(log² D) steps.
  - change: The distances can go up to 1,000,000,000,000.
    then: Create places of the tree only when a line comes there, or use only the distances from the questions, if all of them are known.
  - change: Each answer of an earlier step becomes the fixed price of a new line.
    then: This is a common way to speed up a slow table. Ask for the best line first, and then add the new one.
practice:
  name: Monster Game II
  url: https://cses.fi/problemset/task/2085
bug:
  hints:
    - In the samples, all distances are short.
    - Which distances does the tree cover? Look at a question for 1,000,000 km.
  broken: 'const longest = 100000'
  fixed: 'const longest = 1000000'
  why: The limits allow up to 1,000,000 km, but the broken tree ends at 100,000. An offer that only wins beyond this point looks useless and is thrown away. So long distances get a price that is too high.
---
A town moves to a new valley, and people rent carts for their things. Each cart owner makes an offer with two numbers, a fixed price and a price for each kilometre. For a distance of `x` kilometres, an offer costs the fixed price plus `x` times the price for a kilometre.

All day long, new offers come in, and people ask questions. A question gives a distance and wants to know the cheapest price among all offers so far. Offers never end.

Answer all questions.

## Input

The first line has `q`, the number of events. Each of the next `q` lines has one event.

- `1 a b` is a new offer with the fixed price `a` and the price `b` for each kilometre
- `2 x` is a question for the distance `x`

The first event is an offer, and there is at least one question.

## Output

For each question, print the cheapest price on its own line.

## Limits

- `2 ≤ q ≤ 200,000`
- `a` is from `0` to `1,000,000,000,000`
- `b` and `x` are from `0` to `1,000,000`
