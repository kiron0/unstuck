---
title: Huts of the same height
level: hard
topic: union-find
added: 2027-01-02T00:14:00+06:00
summary: Count the pairs of huts with the same height, where no hut on the way between them is higher.
time: 2
memory: 256
samples: 2
notes:
  - The huts 1 and 3 have the height 2, and on the way between them there is only the lower hut 2. The huts 4 and 5 have the height 3 and are neighbours.
  - Both huts with the height 1 are neighbours of the higher hut in the middle. So the way between them goes over this hut.
hints:
  - Look at the highest huts only. Which pairs of them count? And what happens to the trail network if you take these huts away?
  - Now go the other way. Begin with the low huts and add higher ones step by step. When is the way between two huts of the height x free of higher huts?
  - Go through the trails in the order of their higher end. Each trail joins two groups. For each group, store its greatest height and how many huts have it. When do new pairs come up?
quiz:
  options: [trees, graphs, heaps]
  tell: >-
    A way is good if nothing on it is higher than its ends. If you add the trails from low to high, groups grow together, and each group only needs to know its top.
thinking:
  limits: >-
    There are up to 200,000 huts, and there can be about 20,000,000,000 good pairs. So you cannot look at pairs one by one. Sorting and a few steps for each trail are fast enough.
  slow: >-
    Start at each hut, and walk over all huts that are not higher. Count the ones with the same height.
  pattern: >-
    The condition is about the highest hut on a way. That means: add things in the order of their height, and see who is connected at that moment.
  build: >-
    At the start, each hut is a group of its own, with its own height and the number 1. Sort the trails by the higher one of their two huts. For each trail, look at the two groups. If both have the same greatest height, multiply their numbers, and add this to the answer. Then join the groups. With equal heights, the numbers are added. Otherwise, the group with the greater height passes on its height and number.
  corners: >-
    All huts can have the same height, and then every pair counts. A single hut has no pair. The answer can be larger than usual whole numbers in some languages. The order matters for trails with one low and one high end, so sort by the higher end.
complexity:
  time: O(n × log(n))
  space: O(n)
  why: Sorting the trails takes this time. Joining the groups is almost free.
method:
  name: Join from low to high and remember the top
  spot:
    - The largest value on a way decides
    - Pairs must be counted in a tree or network
    - The order of adding is free
  steps:
    - Sort the links by their larger end.
    - Store the top value and its number for each group.
    - Count new pairs when two groups meet.
    - Join the groups.
  why: >-
    In a network without circles, there is exactly one way between two huts. Take two huts with the same height x. They are in the same group as soon as all trails on their way have been added. If nothing on the way is higher than x, all these trails have a higher end of at most x. So the two huts meet at a moment when no trail with a greater height was added yet. At this moment, x is the top of both groups, and the pair is counted exactly once. If the way has a higher hut, one of the two huts is joined with it before the two meet. Then x is not the top of this group any more, and the pair is never counted.
ways:
  - name: Walk from each hut
    time: O(n²)
    note: Simple and good for testing.
  - name: Split at the middle again and again
    time: O(n × log²(n))
    note: Count all ways through a middle hut, and go on with the parts. This works, but it is much more to write.
  - name: Join from low to high
    time: O(n × log(n))
    note: One sorted pass with groups.
tips:
  - If a condition is about the largest value on a way, add the links in sorted order and do not search each way.
  - Ask what a group must know to be joined. Here, two numbers are enough.
  - If two groups meet, the number of new pairs is a product.
twists:
  - change: The ends must be the lowest huts of the way.
    then: Go from high to low, and store the smallest height of each group.
  - change: The network may have circles, and some way without a higher hut is enough.
    then: The same method works. Just skip a trail if both ends are in the same group already.
  - change: A single hut counts as a pair with itself.
    then: Add n to the answer.
practice:
  name: Number of Good Paths
  url: https://leetcode.com/problems/number-of-good-paths/
bug:
  hints:
    - In the samples, the wrong order changes nothing.
    - Try a low hut in the middle with three neighbours. The first one is very high, and the two others have the same height. Which trail should come last?
  broken: 'const level = ([a, b]: number[]) => Math.min(heights[a - 1], heights[b - 1])'
  fixed: 'const level = ([a, b]: number[]) => Math.max(heights[a - 1], heights[b - 1])'
  why: A trail to a high hut may only be used when this height has its turn. With the lower end, a high hut can join a group too early and hide the others.
---
There are `n` mountain huts with the numbers `1` to `n`, and `n - 1` trails. Each trail connects two huts, and you can get from every hut to every other one. So there is exactly one way between two huts. Each hut has a height.

Two different huts form a good pair if they have the same height, and no hut on the way between them is higher than they are.

How many good pairs are there?

## Input

The first line has `n`. The second line has the `n` heights. Each of the next `n - 1` lines has two numbers, the huts at the ends of a trail.

## Output

Print the number of good pairs.

## Limits

- `1 ≤ n ≤ 200,000`
- each height is from `0` to `1,000,000,000`
