---
title: The same order on both days
level: hard
topic: fenwick-trees
added: 2027-01-01T10:21:00+06:00
summary: The same runners race on two days. Count the groups of three that arrive in the same order both times.
time: 3
memory: 256
samples: 2
notes:
  - Runners 4, 1 and 3 arrive in this order on both days, and so do runners 2, 1 and 3. Runners 4 and 2 change places, so no group holds both of them.
  - The second day is exactly the other way round, so no group keeps its order.
hints:
  - Trying all groups of three is too slow. Can you fix one runner of the group and count the others alone? Which one is the best to fix?
  - Fix the one in the middle. You need the number of runners who are before this runner on both days, and the number of those who are behind on both days. Every pair of them makes one group.
  - Go through the first day from the front, and mark in a tree the places of the second day. The marks in front of the current place are the runners who were before both times. The number behind follows from simple counting.
quiz:
  options: [dynamic-programming, segment-trees, prefix-sums]
  tell: >-
    For each item, count earlier items with a smaller value, while items are added one by one. A tree of counts answers this quickly.
thinking:
  limits: >-
    There are up to 200,000 runners. So there are more than 1,000,000,000,000,000 groups of three, and the answer can be that large too. Even all pairs are 20,000,000,000. One walk with a tree of counts needs about 200,000 × 18 steps.
  slow: >-
    Try all groups of three runners from the first day, and check their places on the second day.
  pattern: >-
    Name each runner by the place on the second day. Then the first day is a row of these numbers, and a good group is three numbers in this row that rise from left to right. With a fixed middle one, the left part and the right part do not depend on each other.
  build: >-
    Save the place of each runner on the second day. Then walk through the first day. For a runner with the place p, count the marks at places below p. These runners were before both times. Of all n - p runners behind p on the second day, some are already marked. Take them away, and the rest is behind both times. Multiply both numbers, add the product, and mark p.
  corners: >-
    The runners are only names, so do not compare their numbers. With fewer than three runners, the answer is 0. The first and the last runner of the first day can never be in the middle.
complexity:
  time: O(n × log n)
  space: O(n)
  why: For each runner, one question and one mark go through the tree of counts.
method:
  name: Rename by one order, then fix the middle
  spot:
    - Two orders of the same things are compared
    - Groups of three should be counted
    - The middle item splits the rest into two free parts
  steps:
    - Give each item its place in the second order as a name.
    - Walk through the first order.
    - Count the smaller ones so far with a tree.
    - Work out the larger ones that still come, and multiply.
  why: >-
    Each good group has exactly one runner in the middle, and it is the same one on both days. So if you add up the groups for each middle runner, every group is counted once. For this middle runner, the first one of the group can be anybody who was before both times, and the last one anybody who was behind both times. Any two of them fit together, because the order of first, middle and last is then right on both days. So the number of groups is the product. The number behind both times needs no second tree. On the second day, n - p runners are behind place p. Those of them who were already seen on the first day are the seen ones minus the marks before p. All others still come.
ways:
  - name: All groups of three
    time: O(n³)
    note: Good for testing.
  - name: All pairs
    time: O(n²)
    note: Fix the middle runner and count both sides with a simple loop.
  - name: Tree of counts
    time: O(n log n)
    note: The same idea, but the counting is fast.
  - name: Sort and merge
    time: O(n log n)
    note: While the row is sorted by merging, the number of smaller ones on the left can be counted as well.
tips:
  - Two orders are hard to compare. Rename the items so that one order becomes 1, 2, 3 and so on.
  - For groups of three, try the middle item first.
  - The product stays below 2^53 here, but in C++ you need 64-bit numbers.
twists:
  - change: Count groups of four.
    then: A single middle is not enough. Keep one tree for each length, and count the rows of length 1, 2, 3 and 4 that end at each runner.
  - change: Count pairs that keep their order.
    then: For each runner, only add the number before both times.
  - change: There is a third day.
    then: The tree alone is not enough any more. Sort by the first day, split the row into halves, and count across both halves with a tree.
practice:
  name: Count Good Triplets in an Array
  url: https://leetcode.com/problems/count-good-triplets-in-an-array/
bug:
  hints:
    - In the samples, a middle runner never has somebody in front on both days and also somebody who fell behind on the second day.
    - On the first day, runner 1 wins. On the second day, runner 1 is last. Is runner 1 counted as somebody who still comes?
  broken: 'const behind = n - place'
  fixed: 'const behind = n - place - (seen - before)'
  why: Some runners behind this place on the second day were in front on the first day. They do not count, because they have to be behind on both days.
---
At a running weekend, the same `n` runners race on Saturday and on Sunday. They have the numbers `1` to `n` on their shirts. On each day, nobody arrives at the same time as somebody else.

Three friends say that they arrived in exactly the same order on both days. It does not matter how many others were between them. Now everybody wants to know how special this is.

Count the groups of three runners that arrive in the same order on both days.

## Input

The first line has `n`. The second line has the runners in the order in which they arrive on Saturday. The third line has the same for Sunday.

## Output

Print the number of groups of three runners with the same order on both days.

## Limits

- `1 ≤ n ≤ 200,000`
- each line has every number from `1` to `n` exactly once
