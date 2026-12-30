---
title: The shortest round walk
level: medium
topic: shortest-paths
added: 2026-12-30T23:20:00+06:00
summary: A walk should come back to its start without using any path twice. What is the smallest number of paths?
time: 2
memory: 256
samples: 2
notes:
  - The only round walk leads over the places 1, 2, 3, 4, 5 and back to 1. The path to place 6 is a dead end.
  - Without using a path twice, you can never come back.
hints:
  - If you know that the walk goes through a certain place, how could you find the shortest one for it?
  - Start a search at one place that visits everything step by step. What does it mean if the search looks at a place that it has already reached over another path?
  - Then two different ways lead there, and together with this path they close a round. Its length is the sum of both distances plus 1. Do this for each start and keep the smallest result.
quiz:
  options: [union-find, trees, backtracking]
  tell: >-
    You want the fewest steps, and all steps count the same. A search in waves gives the distances, and one extra path joins two of them to a round.
thinking:
  limits: >-
    There are up to 2,500 places and 5,000 paths. One search takes about 12,500 steps, so one search for each place takes about 30,000,000. That is fine.
  slow: >-
    Take away one path and look for the shortest way between its two ends. The path closes the round. This needs one search for each path, which is about twice the work.
  pattern: >-
    Every round has a place where it can be started. From there, the round runs apart on two sides, and the two sides meet again at the far end.
  build: >-
    For each start, search in waves and store the distance of each place and where you came from. When you look from a place at a neighbour, there are three cases. If it is the place where you came from, skip it. If it is new, store its distance. Otherwise, you have found a round, and its length is at most both distances plus 1. Keep the smallest length. Stop the search early when the distances are too large to beat it.
  corners: >-
    The network can have several parts, so a search does not always reach everything. If there are no rounds at all, print -1. From a start outside the round, the sum can be too large, but never too small.
complexity:
  time: O(n × (n + m))
  space: O(n + m)
  why: There is one search for each place, and each search looks at each path at most twice.
method:
  name: One search in waves for each start
  spot:
    - The shortest round in a network
    - All steps count the same
    - The network is small enough for a search from everywhere
  steps:
    - Search in waves from a start.
    - Skip the path that you came on.
    - When you meet a known place, add both distances and 1.
    - Repeat for every start and keep the smallest.
  why: >-
    First, no result is too small. When two different ways from the start meet at a path, going out on one and back on the other uses this path only once. So somewhere in it, there is a real round that is at most this long. Second, the right result is found. Take a shortest round and start at one of its places. In the round, the distances along both sides are the true distances, because a shorter way between two of its places would create an even shorter round. So the search meets itself at the far end of the round, and the sum is exactly its length.
ways:
  - name: Try all walks
    time: exponential
    note: Only for very small networks.
  - name: Remove each path once
    time: O(m × (n + m))
    note: Easy to prove, and good for checking.
  - name: One search for each place
    time: O(n × (n + m))
    note: Less work if there are more paths than places.
tips:
  - Remember where you came from, or each path looks like a round with two steps.
  - When you search again and again, stop as early as you can. If twice the distance is not below the best result, nothing better can come.
  - A search in waves is only right if all steps count the same. With different lengths, use the shortest way with a heap.
twists:
  - change: The paths have different lengths.
    then: Remove each path once, and find the shortest way between its ends with Dijkstra.
  - change: All paths are one-way.
    then: From each start, find the shortest way back to it. You do not need to skip the path that you came on.
  - change: The walk must go through place 1.
    then: Search from 1 only, and store for each place over which neighbour of 1 it was reached. A path between two different ones closes a round through 1.
practice:
  name: Graph Girth
  url: https://cses.fi/problemset/task/1707
bug:
  hints:
    - The round in the first sample has an odd number of paths.
    - Think of four places in a ring. When both sides meet, are the two distances equal?
  broken: 'shortest = Math.min(shortest, 2 * steps[now] + 1)'
  fixed: 'shortest = Math.min(shortest, steps[now] + steps[next] + 1)'
  why: The broken line believes that both ends of the closing path are equally far from the start. This is true for odd rounds. In an even round, one end is one step farther away, and so the result is 1 too small.
---
In a large park, there are `n` places with the numbers 1 to `n`, and `m` paths between them. Each path joins two different places, and no two paths join the same two places. You can walk on them in both directions.

You want to go for a round walk. It can start at any place, and it must end at the same place. You must not use any path twice, because this would be boring.

What is the smallest number of paths for such a walk?

## Input

The first line has `n` and `m`. Each of the next `m` lines has two numbers, the places at both ends of a path.

## Output

Print the smallest number of paths. If there is no round walk, print `-1`.

## Limits

- `2 ≤ n ≤ 2,500`
- `1 ≤ m ≤ 5,000`
