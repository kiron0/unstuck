---
title: The gentlest way down
level: medium
topic: shortest-paths
added: 2026-12-29T22:17:00+06:00
summary: You cross a mountain and want to avoid steep steps. Which way is the gentlest, and how short can it be then?
time: 3
memory: 256
samples: 2
notes:
  - Along the top row and down the right side, the steepest step is 3, from 4 to 7. Each other way has a step of at least 5. This way has 4 steps.
  - There is only one row. The step from 2 to 9 cannot be avoided.
hints:
  - First forget the number of steps. How hard is a way? It is not the sum of all its steps, but only the steepest one.
  - Dijkstra finds the smallest sum, because a longer way never gets cheaper. Is this also true if you take the largest step in place of the sum?
  - Run Dijkstra with the steepest step so far as the length of a way. Then you know the best possible steepness. After that, search in waves for the shortest way that only uses steps up to this steepness.
quiz:
  options: [strings, matching, fenwick-trees]
  tell: >-
    You look for the best way through a grid. The cost of a way grows with each step or stays the same, but it never gets smaller.
thinking:
  limits: >-
    The map has up to 160,000 places, and each one has at most four neighbours. So a search with a heap is fast.
  slow: >-
    Try each steepness from 0 upwards, and search for a way that never exceeds it. With heights up to a million, this can take a million searches.
  pattern: >-
    Dijkstra does not need a sum. It only needs that a way never gets better when it gets longer. The largest step of a way has this property. So replace the plus by a maximum.
  build: >-
    Keep the best known steepness for each place, and a heap with the smallest one on top. Take a place out, and look at its neighbours. The steepness of the longer way is the larger one of the old steepness and the new step. If this is better for the neighbour, save it and push it. When the goal is reached, its value is the smallest possible steepness. Then use a simple search in waves from the start, only with steps that are not steeper than that.
  corners: >-
    Going up counts in the same way as going down. If the map has only one place, both answers are 0. The two goals must be handled one after the other. The shortest way among all ways is often too steep, and Dijkstra alone may find a gentle way with many steps too many.
complexity:
  time: O(r × c log (r × c))
  space: O(r × c)
  why: Each connection between two places is pushed onto the heap at most a few times. The second search is linear.
method:
  name: Dijkstra with the largest step
  spot:
    - A way is as bad as its worst part
    - The largest gap, the highest risk or the smallest bridge counts
    - The cost never gets smaller along the way
  steps:
    - Define the cost of a longer way from the old cost and the new step.
    - Check that it never gets smaller.
    - Run Dijkstra with this rule.
    - For a second wish, allow only what fits the best cost, and search again.
  why: >-
    When Dijkstra takes the place with the smallest cost out of the heap, all other open ways have at least this cost. If one of them led to this place later, its cost could only stay the same or grow. So the cost of the place is final. Nothing in this argument uses a sum. For the second question, each way with the best steepness uses only allowed steps, and each way with only allowed steps has at most this steepness. So the shortest way over allowed steps is the right one.
ways:
  - name: Search for the steepness in halves
    time: O(r × c log h)
    note: Here h is the largest height. Test each guess with a simple search.
  - name: Join places in the order of steepness
    time: O(r × c log (r × c))
    note: Sort all steps, and join their ends until start and goal are in one group.
  - name: Dijkstra with the largest step
    time: O(r × c log (r × c))
    note: Finds the best steepness for all places at once.
tips:
  - Do not try to solve both wishes with one search. A place can be reached gently with many steps or steeply with few, and you cannot know yet which one is needed.
  - Put cost and place into one number, such as cost × 2¹⁸ + place. Then a simple heap of numbers is enough.
  - Skip old entries of the heap. If the saved cost is smaller than the one you take out, there was a better way.
twists:
  - change: You want the way whose lowest bridge is as high as possible.
    then: Take the smallest value of a way, and let the heap give you the largest one first.
  - change: There are many questions about two places.
    then: Build the smallest spanning tree. The way in this tree is the gentlest one for each pair.
  - change: You may take one steep step for free.
    then: Search over pairs of a place and a mark that says if the free step is used.
practice:
  name: Path With Minimum Effort
  url: https://leetcode.com/problems/path-with-minimum-effort/
bug:
  hints:
    - In the samples, the last step to the goal is the steepest one of the way.
    - The steepest step is at the beginning of the way, and after that it is almost flat. How hard is the whole way?
  broken: 'const worst = Math.abs(heights[next] - heights[place])'
  fixed: 'const worst = Math.max(steepest, Math.abs(heights[next] - heights[place]))'
  why: The broken line only looks at the last step. A steep step at the beginning is forgotten, so the way seems much easier than it is.
---
A map of a mountain is a grid with `R` rows and `C` columns. For each place, you know its height. You stand in the top left corner, and you want to reach the bottom right corner. In each step, you go up, down, left or right to the next place.

A step is as steep as the difference between the two heights, no matter if you go up or down. A way is as steep as its steepest step. You choose a way that is as gentle as possible.

How steep is it? And how many steps does the shortest way with this steepness have?

## Input

The first line has `R` and `C`. Each of the next `R` lines has `C` heights.

## Output

Print the smallest possible steepness, and the smallest number of steps of a way that is not steeper than this.

## Limits

- `1 ≤ R, C ≤ 400`
- each height is a number from `1` to `1,000,000`
