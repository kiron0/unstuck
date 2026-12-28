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
method:
  name: Free steps first
  spot:
    - You want the cheapest way
    - Each step costs either `0` or `1`
    - The map is too large for a slow search
  steps:
    - 'Keep two lists: places with the current price, and places that cost one more.'
    - Take a place from the first list. Skip it if it is done.
    - Put free neighbours into the first list and the others into the second.
    - When the first list is empty, raise the price by one and swap the lists.
  why: >-
    Everything in the first list costs the same, and nothing cheaper is left. So a place is final the first time you take it. A free step stays at this price, and any other step leads to the next one. No place can turn out cheaper later.
ways:
  - name: Try every way
    time: exponential
    note: Only for a tiny map.
  - name: Dijkstra with a heap
    time: O(R × C × log(R × C))
    note: Correct for all prices, and fast enough here too.
  - name: Two lists
    time: O(R × C)
    note: Shorter and faster when prices are `0` and `1`.
tips:
  - Mark a place as done when you take it out, not when you put it in. It can be put in again at a lower price.
  - A single list with two open ends works as well. Free steps go to the front, the others to the back.
  - Give the map a border of walls, or check the row and the column. Checking only the number of the block lets you slip into the next row.
twists:
  - change: All steps cost the same
    then: One plain list is enough. This is the usual search in rings.
  - change: Prices from `0` to `9`
    then: Keep ten lists in a circle, one for each price that is close.
  - change: You have only `p` pumps and want the shortest way
    then: The number of pumps used becomes part of the place.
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
