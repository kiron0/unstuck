---
title: Roofs against the evening sky
level: hard
topic: heaps
added: 2026-12-31T01:30:00+06:00
summary: From far away, all houses of a town melt into one dark shape. Where does its upper border change, and how high is it?
time: 2
memory: 256
samples: 2
notes:
  - The border goes up to 5 at 1, up to 8 at 3 and down to 5 at 6. At 9, the first house ends and only the ground is left. The third house stands alone from 12 to 14.
  - Both houses have the same height and touch each other, so there is no change at 4.
hints:
  - Think of one place on the ground. Which houses matter for the height of the border there?
  - Only the highest of all houses at this place matters. It can only change where a house begins or ends. So walk over these places from left to right.
  - Keep all houses that have begun in a heap with the highest one on top. Before you read the top, throw away houses on top that have already ended. Houses further down can wait, because they do no harm.
quiz:
  options: [prefix-sums, stacks, greedy]
  tell: >-
    While you walk along, items come and go, and you always need the largest one that is still there. That is what a pile with the largest item on top is good for.
thinking:
  limits: >-
    There are up to 100,000 houses, so there are up to 200,000 places where something can change. If you look at all houses at each place, this takes 20,000,000,000 steps.
  slow: >-
    For each place where a house begins or ends, go through all houses and find the highest one that covers it. This works for a few thousand houses.
  pattern: >-
    From one place to the next, only a few houses change. So keep the set of open houses, and only ask for its largest one.
  build: >-
    Sort the houses by their left end, and collect all left and right ends as sorted places. At each place, put all houses that begin there into the heap. Then remove houses from the top as long as they have ended at or before this place. The height is now that of the top, or 0 if the heap is empty. If it differs from the last height, write down a new point.
  corners: >-
    A house covers the ground from its left end up to, but not including, its right end. If one house ends where another of the same height begins, nothing changes there. Several houses can begin or end at the same place. The border always comes back to 0 at the last right end.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes n log n steps. Each house goes into the heap once and leaves it at most once.
method:
  name: Largest open item with late removal
  spot:
    - Things begin and end along a line
    - You need the largest one that is open
    - Removing from the middle of a heap is hard
  steps:
    - Go over all places where something changes.
    - Add everything that begins there.
    - Remove ended items only when they are on top.
    - Read the top and compare it with the last value.
  why: >-
    The height of the border at a place is the largest height of the houses that cover it. This set of houses is the same everywhere between two neighbouring places, so nothing can change in between. At a place, all houses that have begun are in the heap or were thrown away because they had ended. After the removal, the top has not ended, so it covers this place. All other houses in the heap are not higher, whether they have ended or not. So the top is exactly the highest house that covers the place.
ways:
  - name: Look at all houses at each place
    time: O(n²)
    note: Good for testing.
  - name: Halve the houses and join two borders
    time: O(n log n)
    note: Like sorting by merging. Walk along both borders and take the larger height.
  - name: Heap with late removal
    time: O(n log n)
    note: One walk from left to right.
tips:
  - A heap does not have to be clean. It is enough that its top is right when you read it.
  - Work through everything at the same place before you write down a point. This avoids points that are changed again at once.
  - Decide early whether an end still belongs to the item. Here it does not, and this makes touching houses easy.
twists:
  - change: You want the size of the dark shape.
    then: Add up the height times the distance to the next point.
  - change: Houses are added one after another, and the shape is asked for in between.
    then: Use a segment tree over the places that can set a stretch to at least some height.
  - change: Each house also has a depth, and you want the number of houses that can be seen from the front.
    then: Order the open houses by depth, and mark the one that is nearest at each place.
practice:
  name: The Skyline Problem
  url: https://leetcode.com/problems/the-skyline-problem/
bug:
  hints:
    - In the samples, never two houses have to leave the heap at the same place.
    - A small house stands behind a large one and ends first. What is on top when the large one ends?
  broken: 'if (heap.length && heap[0][1] <= place) take()'
  fixed: 'while (heap.length && heap[0][1] <= place) take()'
  why: The broken line removes only one house at each place. But under it, there can be other houses that ended long ago. Such a house comes to the top and is used although it is no longer there.
---
In the evening, a town looks like one dark shape against the sky. All houses are boxes on flat ground. House `i` stands from `l` to `r` and has the height `h`. Houses can overlap, because some stand behind others.

Walk along the upper border of the shape from left to right. It starts on the ground with the height 0. It goes straight ahead and changes its height at some places. Between two houses that do not touch, it runs on the ground.

List all places where the height changes.

## Input

The first line has `n`. Each of the next `n` lines has the numbers `l`, `r` and `h` of a house.

## Output

Print the number of changes on the first line. Then print one line for each change from left to right, with the place and the new height.

## Limits

- `1 ≤ n ≤ 100,000`
- `0 ≤ l < r ≤ 1,000,000,000`
- `1 ≤ h ≤ 1,000,000,000`
