---
title: Worst road
level: hard
topic: graphs
added: 2026-12-28T21:53:00+06:00
summary: Snow will close one road. Find out how many pairs of towns lose each other in the worst case.
time: 2
memory: 256
samples: 2
notes:
  - Without the road between 3 and 4, the towns 1, 2 and 3 cannot get to 4 and 5. That separates 3 × 2 pairs.
  - The roads form a ring, so there is always a way around.
hints:
  - Most roads can close without any harm. What is special about those that matter?
  - A road matters if no other way leads around it. Walk through the towns once and never take the same road back. How could you notice a way around?
  - Number the towns in the order of the visit. For each town, find the lowest number that it and the towns behind it can get back to. If they cannot get above the road they came by, this road is the only link.
quiz:
  options: [union-find, shortest-paths, trees]
  tell: >-
    You ask which single connection holds a network together. Such a connection is called a bridge, and one deep search with low numbers finds all of them.
thinking:
  limits: >-
    100,000 towns and 200,000 roads. One walk through the whole map is cheap. One walk for each road that could close is not.
  slow: >-
    Close each road in turn and count who can still reach whom. Every try walks over nearly the same map, and most of them find that nothing has changed.
  pattern: >-
    A deep search uses `n - 1` roads, and all other roads lead back to a town on the current path. Those extra roads are the ways around. A road of the search is safe exactly when some extra road jumps over it.
  build: >-
    Give each town its number, and let `back` be the lowest number that can be reached from behind it with one extra road. Count the towns behind each road too. If `back` of the lower town is higher than the number of the upper town, the road is a bridge. It separates `size × (n - size)` pairs.
  corners: >-
    Two towns can have two roads between them, and then neither of them matters. So remember the road you came by, not the town. A long valley breaks recursion, so keep the path in a list.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: Every town is visited once, and every road is seen once from each end.
practice:
  name: Bertown roads
  url: https://codeforces.com/problemset/problem/118/E
bug:
  hints:
    - In the samples, no two towns share more than one road. Try two towns with two roads.
    - You must not go back over the same road. Is that the same as not going back to the same town?
  broken: if (next === parent) continue
  fixed: if (road === arrived[town]) continue
  why: The broken line ignores every road to the town you came from. A second road between the same two towns is a way around, but the code never notices it.
---
A mountain region has `n` towns and `m` roads. Every road can be used in both directions, and at first you can get from every town to every other one.

This winter, snow will close exactly one road, and nobody knows which. If a road closes, some pairs of towns may no longer be connected. Find the highest number of pairs that one closed road can separate.

## Input

The first line has `n` and `m`. Each of the next `m` lines has `a` and `b`: a road connects towns `a` and `b`.

## Output

Print the number of separated pairs in the worst case, or `0` if every road has a way around.

## Limits

- `2 ≤ n ≤ 100,000`
- `n - 1 ≤ m ≤ 200,000`
- A road always connects two different towns, but two towns can share several roads
