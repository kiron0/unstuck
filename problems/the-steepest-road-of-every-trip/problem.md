---
title: The steepest road of every trip
level: medium
topic: union-find
added: 2026-12-31T20:22:00+06:00
summary: The effort of a trip is its steepest road. Add up the effort for every pair of villages in a valley.
time: 3
memory: 256
samples: 2
notes:
  - The trips have the efforts 2 for the villages 1 and 2, 5 for 1 and 3, 5 for 2 and 3, and 7 for each of the three trips to village 4. This is 33.
  - There is only one pair of villages.
hints:
  - There are far too many pairs. Can you ask the other way round? For how many trips is a certain road the steepest one?
  - Take away all roads that are steeper than this one. Which trips are still possible, and which of them use this road?
  - Add the roads from flat to steep. When a road joins two groups of villages, it is the steepest road of every trip from one group to the other. So it counts for the size of the first group times the size of the second one. Union-find keeps the groups and their sizes.
quiz:
  options: [trees, greedy, heaps]
  tell: >-
    Only the largest value on a way counts, so the order of the values matters more than the shape. If you add the roads in this order, groups only grow and get joined.
thinking:
  limits: >-
    With up to 200,000 villages, there are about 20,000,000,000 pairs. So you cannot even look at each pair once. Sorting the roads and joining groups takes a few million steps.
  slow: >-
    Start a walk from each village, and carry the steepest road so far. This takes n² steps and works for some thousand villages.
  pattern: >-
    Do not ask each pair for its road. Ask each road for its pairs. A road is the steepest one of a trip exactly if all other roads of the trip are flatter. So if roads appear from flat to steep, each pair gets its effort at the moment when it is joined.
  build: >-
    Sort the roads by steepness. Each village starts as a group of size 1. For each road, find the groups of its two ends. Add the steepness times both sizes to the answer. Then join the groups and add their sizes.
  corners: >-
    Roads with the same steepness can be taken in any order, because the effort of the trip is the same. There are no rings, so the two ends are always in different groups. The answer can have 16 digits, so be careful in languages with small numbers.
complexity:
  time: O(n × log n)
  space: O(n)
  why: Sorting takes the most time. With path shortening, finding a group takes nearly no steps.
method:
  name: Add links by size, count joined pairs
  spot:
    - A sum over all pairs in a tree
    - Each pair counts its largest or smallest link
    - There are too many pairs to look at
  steps:
    - Sort the links by their value.
    - Add them one by one.
    - Each link counts for size times size.
    - Join the two groups.
  why: >-
    Look at the moment when a road is added. All roads that are there already are at most as steep as this one. The two groups that it joins had no connection before. So each pair with one village in each group gets connected right now, and its trip uses this road and otherwise only roads that are there already. This means that the new road is the steepest one on it. Pairs inside one group were connected before, and their effort was added then. At the end, all villages are in one group, so each pair was joined exactly once, and its effort was added exactly once.
ways:
  - name: A walk from each village
    time: O(n²)
    note: Carry the largest value along the way. Good for testing.
  - name: Split at the steepest road
    time: up to O(n²)
    note: Take the steepest road first. It counts for the sizes of its two sides, and then both sides are handled alone. This is the same idea backwards, but the splitting is hard to do fast.
  - name: Roads from flat to steep
    time: O(n × log n)
    note: Joining is much easier than splitting.
tips:
  - For a sum over all pairs, ask each part of the network how many pairs it counts for.
  - If splitting is hard, turn the order around, and join.
  - Store the size of a group only at its top. All other sizes may be old, and nobody should read them.
twists:
  - change: The effort of a trip is its flattest road.
    then: Sort the roads the other way, from steep to flat. Everything else stays the same.
  - change: The effort is the difference between the steepest and the flattest road.
    then: Compute both sums, and subtract one from the other.
  - change: The network has rings, and everybody takes the trip with the smallest effort.
    then: Skip each road whose ends are in the same group already. This is the method of Kruskal for the cheapest network.
practice:
  name: Sum of Maximum Weights
  url: https://atcoder.jp/contests/abc214/tasks/abc214_d
bug:
  hints:
    - In the samples, one of the two groups always has only one village.
    - Two pairs of villages are joined. How large is the new group, and what does the program write down?
  broken: 'sizes[top]++'
  fixed: 'sizes[top] += sizes[other]'
  why: A whole group joins the other one, and not just one village. If it has more than one village, the size is too small after that, and all later products are wrong.
---
In a mountain valley, `n` villages are joined by `n - 1` roads. There is exactly one way from each village to every other one.

Each road has a steepness. For people on a bicycle, only the worst part of a trip matters. So the effort of a trip between two villages is the steepness of the steepest road on the way.

The tourist office wants to compare this valley with others. For this, it needs the sum of the efforts for all pairs of different villages. Each pair counts once, no matter in which direction you go.

## Input

The first line has `n`. Each of the next `n - 1` lines has three numbers `a`, `b` and `s`, a road with the steepness `s` between the villages `a` and `b`.

## Output

Print the sum of the efforts for all pairs of villages.

## Limits

- `2 ≤ n ≤ 200,000`
- `1 ≤ a, b ≤ n`
- `1 ≤ s ≤ 100,000`
