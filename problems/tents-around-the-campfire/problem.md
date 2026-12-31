---
title: Tents around the campfire
level: easy
topic: two-pointers
added: 2026-12-31T09:20:00+06:00
summary: Tents stand in a line along a river. Visit them in the order of their distance from the campfire.
time: 2
memory: 256
samples: 2
notes:
  - The distances from the fire at 5 are 1, 2, 3, 4 and 7.
  - The fire is to the left of all tents, so the order does not change.
hints:
  - Look at the tents on the left side of the fire only. In which order do their distances come? And on the right side?
  - The nearest tent is somewhere in the middle, and you would have to look for it. But where is the farthest one?
  - It is always at one of the two ends. So put one finger on each end, take the farther tent, and write it at the end of the answer. Then fill the answer from the back to the front.
quiz:
  options: [binary-search, heaps, queues]
  tell: >-
    A sorted row is turned into two sorted rows that meet in the middle. The largest value is always at one of the ends.
thinking:
  limits: >-
    There are up to 200,000 tents. Looking for the nearest one again and again takes up to 40,000,000,000 steps. Sorting by distance is fast enough, but one walk is possible, because the tents are already sorted by place.
  slow: >-
    Compute all distances and sort by them. This is short and takes n log n steps. It does not use that the places are already sorted.
  pattern: >-
    From the left end to the fire, the distances get smaller. From the fire to the right end, they get larger. So the row of distances looks like a valley, and the highest point is at an end.
  build: >-
    Put one finger on the first tent and one on the last tent. Compare how far both are from the fire. Write the farther one at the last free place of the answer, and move its finger one step inwards. Repeat this until the answer is full.
  corners: >-
    If both tents are equally far away, the left one must come first in the answer. As you fill from the back, you have to place the right one first. The fire can also be to the left or to the right of all tents, and there can even be a tent directly at the fire.
complexity:
  time: O(n)
  space: O(n)
  why: Each step writes one tent into the answer and moves one finger.
method:
  name: Two fingers from the ends, fill from the back
  spot:
    - The input is already sorted
    - The new order depends on a distance or a square
    - The largest value is at one of the ends
  steps:
    - Put a finger on each end.
    - Compare both candidates.
    - Write the larger one at the last free place.
    - Move its finger inwards.
  why: >-
    Between the two fingers are exactly the tents that are not yet in the answer. Every tent between them lies between the two outer ones. So it cannot be farther from the fire than both of them. This means that the farthest remaining tent is one of the two, and it belongs at the last free place. After each step, the same is true for the rest, so the whole answer is right.
ways:
  - name: Take the nearest one again and again
    time: O(n²)
    note: Simple, and good for testing.
  - name: Sort by distance
    time: O(n log n)
    note: Works in any order of the input. Take care with equal distances.
  - name: Two fingers from the ends
    time: O(n)
    note: No sorting, and the finding of the middle is not needed.
  - name: Two fingers from the middle outwards
    time: O(n)
    note: Find the fire by halving first. Good if only the k nearest tents are wanted.
tips:
  - If it is hard to fill a list from the front, try to fill it from the back.
  - When something is already sorted, look for a way that uses it before you sort again.
  - The same picture appears for squares of sorted numbers, where large negative numbers give large squares.
twists:
  - change: Only the k nearest tents are wanted.
    then: Search the first tent of the group by halving. The group is always a stretch of the row.
  - change: The tents stand on the ring road around a lake.
    then: Find the place opposite the fire. There, the ring can be cut open, and you get a row again.
  - change: There are several fires, and the distance to the nearest one counts.
    then: Now there is a valley at each fire. Join the sorted sides with a heap.
practice:
  name: Squares of a Sorted Array
  url: https://leetcode.com/problems/squares-of-a-sorted-array/
bug:
  hints:
    - In the samples, no two tents are equally far from the fire.
    - The fire is at 0, and there are tents at -2, 0 and 2. In which order are they placed from the back?
  broken: 'order[i] = fire - tents[low] >= tents[high] - fire ? tents[low++] : tents[high--]'
  fixed: 'order[i] = fire - tents[low] > tents[high] - fire ? tents[low++] : tents[high--]'
  why: The answer is filled from the back. If both tents are equally far away, the one that is placed first comes later in the answer. The left one should come earlier, so the right one has to be placed first.
---
Along a river, `n` tents stand in a straight line. There is a signpost on the way, and the place of each tent is its distance from this post in metres. Places to the left of the post have negative numbers.

A campfire burns at place `f`. In the evening, a cook brings soup to all tents. The nearest tent gets it first, then the second nearest, and so on. If two tents are equally far from the fire, the one with the smaller number comes first.

In which order do the tents get their soup?

## Input

The first line has `n` and `f`. The second line has the places of the `n` tents. They are sorted from the smallest to the largest, and no two tents are at the same place.

## Output

Print the places of the tents in the order in which they get soup, on one line.

## Limits

- `1 ≤ n ≤ 200,000`
- `f` and all places are from `-1,000,000,000` to `1,000,000,000`
