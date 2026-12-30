---
title: Ponds on the island
level: medium
topic: graphs
added: 2026-12-30T18:30:00+06:00
summary: A map shows land and water. Count the ponds that are closed in by land, and find the size of the largest one.
time: 2
memory: 256
samples: 2
notes:
  - The water in the second row is a pond with 3 squares, and the two single squares in the fourth row are ponds too. The water at the top belongs to the sea, because it touches the border.
  - All the water touches the border, so there is no pond.
hints:
  - Start at one square of water and visit all the water that is connected to it. How do you notice that this water is part of the sea?
  - Each square needs to be visited only once. Mark it as soon as you see it, so that no area is counted twice.
  - Even if you find the border, finish the whole area. Otherwise, the rest of this sea looks like a new pond later.
quiz:
  options: [prefix-sums, shortest-paths, backtracking]
  tell: >-
    Squares that touch each other form areas, and you need to know something about each area. This is a search through connected places.
thinking:
  limits: >-
    The map can have 1,000 by 1,000 squares, so there are up to 1,000,000 squares. Each one can be looked at a few times, but no search may start from the beginning for each square.
  slow: >-
    For each square of water, search for a way to the border. If one pond fills almost the whole map, this visits 1,000,000 squares 1,000,000 times.
  pattern: >-
    All squares of one area have the same answer. So search each area once, and collect everything you want to know about it on the way.
  build: >-
    Go through all squares. When you find water that is not marked, start a new area. Put the square on a list of open squares and mark it. Take squares from the list, count them, note whether one lies on the border, and add the neighbours with unmarked water. When the list is empty, the area is complete. If it never touched the border, it is a pond.
  corners: >-
    The border has four sides, not only the top and the bottom. Ponds that touch only at a corner are two ponds. On a map with only one row, all water touches the border. A long pond can be too deep for a function that calls itself.
complexity:
  time: O(h × w)
  space: O(h × w)
  why: Each square is marked once, and its four neighbours are looked at once.
method:
  name: Visit each area once
  spot:
    - Squares or places that are connected
    - A question about each connected area
    - A special kind of area must be left out
  steps:
    - Find a square that is not marked yet.
    - Visit everything connected to it and mark it.
    - Collect the size and other facts on the way.
    - Decide about the area only when it is complete.
  why: >-
    The search adds every neighbour with water, so it reaches all squares that are connected to the first one. It never crosses land, so it does not reach any other area. Each area is started exactly once, because all its squares are marked after the first search. An area is part of the sea if one of its squares lies on the border. The search looks at all its squares, so it cannot miss this.
ways:
  - name: Look for the border from each square
    time: O((h × w)²)
    note: Good for testing on small maps.
  - name: Fill the sea first
    time: O(h × w)
    note: Start from all water on the border and mark it. All areas that are left are ponds.
  - name: Join neighbours into groups
    time: O(h × w)
    note: Join all border squares with one extra place. Groups without this place are ponds.
tips:
  - Mark a square when you put it on the list, not when you take it off. Otherwise, it can be on the list several times.
  - Use your own list instead of a function that calls itself. With a million squares, the calls can go too deep.
  - Give each square one number, row times width plus column. Then a list of squares is just a list of numbers.
twists:
  - change: Water that touches at corners is also connected.
    then: Look at all eight neighbours. The rest stays the same.
  - change: Find the islands inside of ponds, too.
    then: Search land and water in turn from the outside to the inside, and note how deep each area is.
  - change: The sea rises, and low land goes under water.
    then: Sort the land by height, add it step by step, and join groups of water.
practice:
  name: Number of Closed Islands
  url: https://leetcode.com/problems/number-of-closed-islands/
bug:
  hints:
    - In the samples, all water of the sea touches the top or the bottom somewhere.
    - The map has three rows, and there is water only at the left end of the middle row. Is it a pond?
  broken: 'if (row === 0 || row === h - 1) inside = false'
  fixed: 'if (row === 0 || row === h - 1 || column === 0 || column === w - 1) inside = false'
  why: The broken line only checks the top and the bottom of the map. Water can also touch the left or the right side, and then it belongs to the sea as well.
---
You have a map of an island. It is made of squares. A `#` is land, and a `.` is water.

Two squares of water belong together if they share a side. All the water that touches the border of the map belongs to the sea. This also holds for all water that is connected with it.

The other areas of water are ponds. How many ponds are there, and how many squares does the largest one have?

## Input

The first line has the height `h` and the width `w` of the map. Each of the next `h` lines has `w` letters, each one `#` or `.`.

## Output

Print two numbers, the number of ponds and the size of the largest pond. If there is no pond, print `0 0`.

## Limits

- `1 ≤ h, w ≤ 1,000`
