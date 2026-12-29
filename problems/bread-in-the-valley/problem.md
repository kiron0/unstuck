---
title: Bread in the valley
level: hard
topic: trees
added: 2026-12-29T19:17:00+06:00
summary: New bakeries open in the villages of a valley. How far is it from a village to the nearest one?
time: 4
memory: 512
samples: 2
notes:
  - At first, the way from village 4 to the bakery in village 1 is 9 km long. Then a bakery opens in village 3, and that one is only 7 km away.
  - The only bakery is in village 1. The question about village 1 has the answer 0.
hints:
  - A search through the whole valley for each question is too slow. What if you only save one number for each village, and update a few of them when a bakery opens?
  - Choose one village M in the middle, so that the valley falls into pieces without it. A way from one piece to another must lead through M. So for these ways, the distance from M to its nearest bakery is all you need.
  - Do the same inside each piece, again and again. If you always choose the middle well, each piece has at most half of the villages. So each village belongs to at most 17 pieces, and each event looks only at their middles.
quiz:
  options: [bits, two-pointers, greedy]
  tell: >-
    The villages and roads have no circle, and there are many questions about distances. A tree can be cut in halves again and again.
thinking:
  limits: >-
    There are 100,000 villages and 100,000 events. One search for each event makes 10 billion steps.
  slow: >-
    For each question, walk through the valley from this village until you have seen all bakeries.
  pattern: >-
    To cut a list in halves is easy. In a tree, one village does the same, because there is always one whose removal leaves only pieces with at most half of the villages. This is known as centroid decomposition.
  build: >-
    Find the middle of the whole valley. Save the distance from it to each village of the piece. Then remove it, and do the same with each piece that is left. Each middle also gets a link to the middle of the piece around it. When a bakery opens, follow these links from its village, and improve the best distance at each middle. For a question, follow the links as well. At each middle, add the way to it and its best distance, and keep the smallest sum.
  corners: >-
    A long valley without branches is too deep for a recursive walk in many languages, so use a list. A village can be a middle itself, so begin with the village and not with its link. The nearest bakery is not always in the smallest piece, so follow the links up to the end. A bakery can open where there already is one.
complexity:
  time: O((n + q) log n)
  space: O(n log n)
  why: Each village belongs to at most 17 pieces, and each event does one step for each of them.
method:
  name: Middles of smaller and smaller pieces
  spot:
    - Many questions about distances in a tree
    - Marks are added between the questions
    - All ways through one point are easy to handle
  steps:
    - Find a point whose removal leaves pieces of at most half the size.
    - Save the distances from it to all points of its piece.
    - Repeat this in each piece, and link each middle to the one above.
    - Answer each event at the middles on the chain of links.
  why: >-
    Take a village V and its nearest bakery B. In the beginning, both are in the same piece, and in the end they are not. Look at the middle M whose removal separates them, or that is one of them. The way from V to B leads through M, so its length is the way from V to M plus the way from M to B. Both numbers are known at M, so you find the right answer there. At other middles, the sum may be the length of a detour, but it is never too small. So the smallest sum is right.
ways:
  - name: One search for each question
    time: O(n × q)
    note: Fine for a few thousand villages.
  - name: Events in blocks
    time: O((n + q) × √q)
    note: After every few hundred new bakeries, run one search for the whole valley. Between them, compare with the newest bakeries one by one.
  - name: Middles of smaller and smaller pieces
    time: O((n + q) log n)
    note: Fast, and it answers each question at once.
tips:
  - To find the middle, go through the piece backwards in the order of a walk. The first village with at least half of all villages below it is the middle.
  - Save the distances for each level in a list of their own. Then you need no other way to find distances in the tree.
  - Test a long line and a star. They show at once if the middle is chosen badly.
twists:
  - change: Bakeries can close, too.
    then: Keep a heap of distances at each middle, and throw out closed ones late.
  - change: How many bakeries are at most d km away?
    then: Keep sorted distances or a Fenwick tree at each middle, and subtract what comes from the same piece.
  - change: All bakeries are known from the start.
    then: One search that starts at all bakeries at the same time is enough.
practice:
  name: Xenia and Tree
  url: https://codeforces.com/problemset/problem/342/E
bug:
  hints:
    - In the samples, the smallest piece with a bakery always gives the nearest one.
    - A bakery is in your own small piece, but far away. Another one is close, just behind the middle of the larger piece. Do you still see it?
  broken: 'for (let hub = village; hub >= 0 && nearest === Infinity; hub = above[hub]) {'
  fixed: 'for (let hub = village; hub >= 0; hub = above[hub]) {'
  why: The broken line stops at the smallest piece that has any bakery. But a village at the edge of its piece can have a much closer bakery outside of it.
---
In a valley, `n` villages are connected by `n - 1` roads. There is exactly one way between each two villages, and you know the length of each road.

The only bakery is in village `1`. Over the years, new bakeries open in other villages. From time to time, somebody asks how far it is from a village to the nearest bakery at that moment.

Answer all questions.

## Input

The first line has `n` and `q`. Each of the next `n - 1` lines has two villages and the length of the road between them in km. Then `q` lines describe what happens, in this order. `1 v` means that a bakery opens in village `v`. `2 v` is a question about village `v`.

## Output

For each question, print the distance to the nearest bakery on its own line.

## Limits

- `1 ≤ n, q ≤ 100,000`
- each road is from `1` to `1,000` km long
- there is at least one question
- a bakery can open in a village that already has one, and this changes nothing
