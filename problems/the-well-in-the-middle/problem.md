---
title: The well in the middle
level: medium
topic: trees
added: 2026-12-30T16:30:00+06:00
summary: Huts are joined by paths without any round trip. Find all huts from which the farthest other hut is as near as possible.
time: 3
memory: 256
samples: 2
notes:
  - From hut 3, no hut is more than 2 paths away. From all other huts, some hut is at least 3 paths away.
  - From hut 2, the farthest hut is 4, and from hut 3, it is hut 1. Both are 2 paths away, so both huts are good.
hints:
  - The farthest hut from anywhere is always a hut at the end, with only one path. What happens to all the farthest distances if you take away all these end huts at once?
  - After taking away the end huts, each distance to the farthest hut is exactly 1 smaller, and the best huts are still the same. So do it again with the smaller village.
  - Take away layer after layer until one or two huts are left. Count for each hut how many paths it still has, so you find the next end huts without searching.
quiz:
  options: [shortest-paths, greedy, two-pointers]
  tell: >-
    All huts are connected and there is only one way between any two of them. That is a tree, and the task asks for its centre.
thinking:
  limits: >-
    There are up to 200,000 huts. One search through the whole village for each hut would need 40,000,000,000 steps.
  slow: >-
    From each hut, walk through the village and note the largest distance. Then keep the huts with the smallest one. This is fine for about 2,000 huts.
  pattern: >-
    The far places are always at the outside. So instead of searching for the middle from each hut, take the outside away and see what remains.
  build: >-
    Count the paths of each hut. The first layer is all huts with one path. While more than two huts are left, remove the layer. Each removed hut takes one path away from its neighbour. If a neighbour now has exactly one path, it belongs to the next layer. The last layer holds the best huts. The distance is the number of removed layers, plus 1 if two huts are left.
  corners: >-
    With one hut, there is no path at all, and the distance is 0. With two huts, both are best, and nothing is removed. Print the numbers in increasing order as numbers, not as text.
complexity:
  time: O(n)
  space: O(n)
  why: Each hut is removed at most once, and each path is looked at twice.
method:
  name: Peel a tree from the outside
  spot:
    - A tree, and you look for its middle
    - The largest distance should be as small as possible
    - The outer parts can be removed without changing the answer
  steps:
    - Count the neighbours of each place.
    - Collect all places with one neighbour.
    - Remove them together and lower the counts of their neighbours.
    - Repeat with the new ends until one or two places are left.
  why: >-
    In a village with at least three huts, take any hut that is not an end. Its farthest hut is always an end, because from any other hut you could walk on to one that is farther away. When all ends are removed, each longest walk from this hut gets shorter by exactly 1, and none of the others becomes longer. So all remaining huts lose 1, and the best ones stay the best. An end hut itself is never best here, because its only neighbour is nearer to everything else. At the end, one hut or two neighbours are left. A village of three or more always has a hut that is not an end, so the process never removes everything.
ways:
  - name: Search from each hut
    time: O(n²)
    note: Good for testing and small villages.
  - name: Middle of the longest walk
    time: O(n)
    note: Search from any hut to the farthest one, and from there again. The middle of this walk gives the answer.
  - name: Peel layer after layer
    time: O(n)
    note: One simple loop, and no need to store a walk.
tips:
  - Handle whole layers, not single huts. If you remove a new end in the same round, the layers get mixed up.
  - Test with 1 and 2 huts first. Many solutions fail there, because no hut has one path, or because nothing should be removed.
  - Compare the peeling with the longest walk. If the walk has an even number of paths, there is one middle, and otherwise there are two.
twists:
  - change: The paths have different lengths.
    then: Use the longest walk and look for the best place near its middle. Whole layers no longer have the same distance.
  - change: Minimise the sum of all distances instead of the largest one.
    then: Look for the place where no branch has more than half of all huts, or move the root and update the sum.
  - change: Two wells may be built.
    then: Cut one path, solve both parts, and find the best cut. Results for all parts can be prepared in two walks.
practice:
  name: Minimum Height Trees
  url: https://leetcode.com/problems/minimum-height-trees/
bug:
  hints:
    - The samples have fewer than 10 huts.
    - Suppose that the two best huts are 9 and 10. What does JavaScript do when you sort them without a rule?
  broken: layer.sort()
  fixed: layer.sort((one, other) => one - other)
  why: Without a rule, sort compares the numbers as text. Then 10 comes before 9, because the letter 1 is smaller than the letter 9. The rule compares them as numbers.
---
A village in the hills has `n` huts, numbered from 1 to `n`. They are joined by `n - 1` paths, so that you can get from each hut to every other one, and there is only one way to do it without turning back.

The village wants to dig a well next to one of the huts. Nobody should have to walk too far. So for each hut, look at the hut that is farthest away from it, counted in paths. This number should be as small as possible for the hut with the well.

Find this smallest number, and all huts that reach it.

## Input

The first line has `n`. Each of the next `n - 1` lines has two numbers, the huts at both ends of a path.

## Output

Print the smallest number on the first line. On the second line, print all huts that reach it, in increasing order.

## Limits

- `1 ≤ n ≤ 200,000`
- the paths connect all huts
