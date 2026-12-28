---
title: Flooded lanes
level: medium
topic: graphs
added: 2026-12-28T15:00:00+06:00
summary: Cross a flooded neighbourhood with as few pumps as possible.
time: 2
memory: 256
samples: 2
notes:
  - The dry blocks form a path all the way, so no pump is needed.
  - Both ways out of the first corner are flooded. One pump at the top, and the rest is dry.
hints:
  - All steps look equal, but only some of them cost something. What are the two possible costs of a step?
  - A step onto a dry block costs 0 and a step onto a flooded one costs 1. Explore everything you can reach for free before you pay.
  - Keep two lists. One holds blocks reachable with the pumps used so far, the other holds flooded blocks at their edge. When the first list runs out, use one more pump and swap.
quiz:
  options: [dynamic-programming, union-find, greedy]
  tell: >-
    You look for the cheapest path through a grid, and every step costs either 0 or 1. Search the free steps first, then pay for one more.
thinking:
  limits: >-
    A grid of 250,000 blocks. Each block can be visited a few times, but paths cannot be tried one by one.
  slow: >-
    Dijkstra's algorithm gives the right answer, with a heap that sorts the distances. But here the distances in the heap never differ by more than 1. Sorting them is too much machinery.
  pattern: >-
    When every step costs 0 or 1, the distances come in clean layers. First everything that needs 0 pumps, then everything that needs 1, and so on.
  build: >-
    Take blocks from the current list. A dry neighbour joins the same list, because it costs nothing. A flooded neighbour joins the next list. When the current list is empty, count one pump and move to the next one. The first time you take the goal, you have the answer.
  corners: >-
    Mark a block as done when you take it, and skip it if you meet it again. Check the left and right borders. If blocks are numbered row by row, the block after the end of a row is the start of the next one, and that is not a neighbour.
complexity:
  time: O(R × C)
  space: O(R × C)
  why: Each block is expanded once and looks at four neighbours.
practice:
  name: Labyrinth
  url: https://codeforces.com/problemset/problem/1063/B
bug:
  hints:
    - The search sometimes walks out of the map on the right. Where does it come back in?
    - For a row with `cols` blocks, what is the last valid column?
  broken: if (r < 0 || r >= rows || c < 0 || c > cols) continue
  fixed: if (r < 0 || r >= rows || c < 0 || c >= cols) continue
  why: Columns go from `0` to `cols - 1`. With `c > cols`, column `cols` is allowed, and in the row-by-row numbering it is the first block of the next row. The search jumps across the map.
---
After heavy rain, the map of a neighbourhood is a grid with `R` rows and `C` columns. A dry block is `.` and a flooded one is `~`.

You start in the top left corner and want to reach the bottom right corner. You can move up, down, left and right. To enter a flooded block, you need one pump, and it stays there. Find the smallest number of pumps for the trip. Both corners are dry.

## Input

The first line has `R` and `C`. Each of the next `R` lines has `C` characters.

## Output

Print the smallest number of pumps.

## Limits

- `1 ≤ R, C ≤ 500`
