---
title: Terrace pools
level: medium
topic: two-pointers
added: 2026-12-28T15:25:00+06:00
summary: Rain fills the gaps between terraces on a hillside. Find all the water and the deepest pool.
time: 2
memory: 256
samples: 2
notes:
  - The water stands 3, 2, 4 and 1 deep on terraces 2 to 5. That is 10 in total, and the deepest spot is 4.
  - All terraces are level, so every drop runs off.
hints:
  - Look at one terrace only. What decides how high the water can stand above it?
  - The water rises to the lower one of two walls, the tallest terrace on its left and the tallest on its right. You could store both for every terrace.
  - Walk in from both ends. The side with the lower wall is already decided, because the other side has something taller. Settle that terrace and move on.
quiz:
  options: [stacks, dynamic-programming, greedy]
  tell: >-
    The answer for a spot depends on the lower of two sides, and both sides only grow as you walk in. That lets you settle one end at a time. A stack can solve this too, but it needs extra memory.
thinking:
  limits: >-
    200,000 terraces. Looking left and right again for each one takes up to 40 billion steps. You need one pass, or a few.
  slow: >-
    For each terrace, scan left for the tallest wall and right for the tallest wall. Neighbours scan nearly the same terraces, and the tallest one rarely changes.
  pattern: >-
    Only the lower wall matters. If the tallest so far on the left is lower than the tallest so far on the right, the left one decides, whatever stands in the middle. So you can settle a terrace before you have seen everything.
  build: >-
    Keep two ends and the tallest terrace seen from each. Take the end with the lower wall, note the depth as wall minus height, and step inwards. Every step settles one terrace.
  corners: >-
    Raise the wall before you measure, so that the depth is never negative. The two walls can be equal, and then either side is fine. The total can pass 32 bits in C++.
complexity:
  time: O(n)
  space: O(1)
  why: Each step moves one of the two ends inwards.
method:
  name: Settle the lower side
  spot:
    - A place depends on the best value to its left and to its right
    - Only the smaller of both counts
    - Both can only grow as you walk
  steps:
    - Start at both ends, and keep the tallest wall seen from each side.
    - Compare the two walls. The lower one decides for its side.
    - Settle that terrace, then step inwards.
    - Stop when the two ends have passed each other.
  why: >-
    Say the left wall is the lower one. It is the true tallest on the left of this terrace. On the right, there is a wall at least as tall as the right wall, which is taller. So the water stands exactly as high as the left wall, whatever lies in between. The other side works the same way.
ways:
  - name: Look left and right for each terrace
    time: O(n²)
    note: Up to about 20,000 terraces.
  - name: Two lists with the tallest so far
    time: O(n) time, O(n) memory
    note: The easiest one to get right.
  - name: Two ends
    time: O(n) time, O(1) memory
    note: The same idea without the lists.
tips:
  - Write the version with two lists first. It gives you the right answers to compare with.
  - Update the wall with the terrace itself before you measure. Then no depth is below `0`.
  - Test a slope, a flat hill, and a single peak. All of them hold no water.
twists:
  - change: The largest box of water between two walls
    then: Also two ends, and again the lower wall moves. Here only the two walls count, not the ground.
  - change: Count the separate pools
    then: Follow the depth from left to right, and count where it rises from `0`.
  - change: A whole landscape on a grid
    then: Start at the border with a heap, and always go on at the lowest place.
practice:
  name: Trapping Rain Water
  url: https://leetcode.com/problems/trapping-rain-water/
bug:
  hints:
    - In the samples, both ends are equally high. Try `5 0 2`.
    - When one wall is lower than the other, where does the water run out?
  broken: "const depth = leftWall > rightWall ? leftWall - heights[left++] : rightWall - heights[right--]"
  fixed: "const depth = leftWall < rightWall ? leftWall - heights[left++] : rightWall - heights[right--]"
  why: Water runs out over the lower wall. The broken line fills the pool up to the higher one.
---
A hillside has `n` terraces in a row, each one metre wide. After heavy rain, water stands wherever higher terraces hold it in on both sides. At the two ends it runs off.

The gardener wants two numbers: how much water stands on the terraces in total, and how deep it is at the deepest spot.

## Input

The first line has `n`. The second line has the height of each terrace, from left to right.

## Output

Print the total amount of water and the greatest depth.

## Limits

- `1 ≤ n ≤ 200,000`
- Every height is between `0` and `1,000,000,000`
