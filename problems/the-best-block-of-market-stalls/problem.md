---
title: The best block of market stalls
level: medium
topic: dynamic-programming
added: 2026-12-30T13:30:00+06:00
summary: Each stall place on a market square earns or costs money. Which rectangle of places brings in the most?
time: 1
memory: 256
samples: 2
notes:
  - Rows 2 and 3 with columns 1 and 2 bring in -1 + 4 + 3 + 1, which is 7. No rectangle brings in more.
  - The first place alone brings in 4. The whole upper row also brings in 4, but it has 3 places.
hints:
  - Think of a market with only one row first. How do you find the best stretch of places there, in one walk from left to right?
  - Now choose the first and the last row of the rectangle. Add up each column between these two rows, and the rectangle becomes a stretch in one row of sums.
  - Keep the first row and move the last row down one by one. Then you only add one new row to the sums each time, and you never add up a column again from the start.
quiz:
  options: [binary-search, graphs, greedy]
  tell: >-
    With the first and the last row fixed, the grid shrinks to one row of sums. There, the best stretch that ends at a place follows from the best one that ends just before it.
thinking:
  limits: >-
    There are at most 100 rows, so there are 5,050 pairs of a first and a last row. One walk over 1,000 columns for each pair makes about 5,000,000 steps.
  slow: >-
    Try each rectangle and add up its places. There are more than two billion rectangles, even before you start to add.
  pattern: >-
    The question for one row is well known and needs one walk. The trick is to turn the grid into many questions of this kind.
  build: >-
    For each first row, start with a row of zeros. Add the next row to it, and then walk over the sums from left to right. Keep the best sum of a stretch that ends at the current place. If the sum before is above 0, the stretch goes on, and if not, a new one starts here. Compare each of these sums with the best one so far. If they are equal, compare the numbers of places.
  corners: >-
    If all places cost money, you must still rent one, so the best sum is below 0. If the sum before is exactly 0, a new start gives the same sum with fewer places.
complexity:
  time: O(n² × m)
  space: O(m)
  why: There are about n² / 2 pairs of rows, and for each of them, one walk adds a row and looks for the best stretch. Only one row of sums is stored.
method:
  name: Fix two borders, walk along the rest
  spot:
    - The best rectangle in a grid is wanted
    - Values can be below zero
    - One side of the grid is short
  steps:
    - Choose the first row.
    - Move the last row down and add it to the column sums.
    - Find the best stretch in the sums in one walk.
    - Start again whenever the sum so far does not help.
  why: >-
    Each rectangle has one first row, one last row and one stretch of columns, so it is looked at exactly once as a stretch in one of the rows of sums. In such a row, take the best stretch that ends at some place. Without its last place, it is either empty or a stretch that ends one place earlier. In the second case, it must be the best one there, because a better one would make the whole stretch better too. So it is enough to know the best sum that ends one place earlier, and to use it only if it is above 0.
ways:
  - name: Try all rectangles with a table of sums
    time: O(n² × m²)
    note: Each rectangle takes four looks into the table, but there are too many of them.
  - name: Fix two rows and walk along the columns
    time: O(n² × m)
    note: Short and fast. Let the short side be the one with the pairs.
  - name: Split the grid in halves again and again
    time: O(n² × m)
    note: Also possible, but longer and no faster here.
tips:
  - If the grid has more rows than columns, turn it first. The work depends on the square of the side that you use for the pairs.
  - Start the best sum with minus infinity or with the first place, never with 0.
  - Test with a grid where all values are below 0, and with a grid of zeros.
twists:
  - change: The rectangle may have at most k places.
    then: For each pair of rows, the stretch has a longest width. Use running totals and a queue that keeps the smallest one in reach.
  - change: You may leave out all places and earn 0.
    then: Start the best sum with 0. That is the only change.
  - change: The market goes around a corner, so the last column is beside the first one.
    then: For each row of sums, also take the total without the worst stretch.
practice:
  name: Maximum Sum (UVa 108)
  url: https://onlinejudge.org/external/1/108.pdf
bug:
  hints:
    - In both samples, there is a good place somewhere.
    - What does the code print if each place costs money?
  broken: let best = 0
  fixed: let best = -Infinity
  why: The broken line starts with a sum of 0, as if it were possible to rent nothing. If all places cost money, no rectangle is better than that, and the code prints 0 with 0 places. The first real rectangle must always count.
---
A cheese maker wants to sell on the market square. The square is divided into `n` rows with `m` places each. For each place, the cheese maker knows how much money it brings in after the rent. At a good corner, that is a lot. At a windy one, it can be less than nothing.

The town only rents out whole rectangles. So the cheese maker must take all places from one row to another and from one column to another, and at least one place in total.

How much can the best rectangle bring in? If several rectangles bring in the same, the cheese maker takes one with the fewest places, because that is less work.

## Input

The first line has `n` and `m`. Each of the next `n` lines has `m` whole numbers, the money for each place of a row. A number below zero means that the place costs more than it brings in.

## Output

Print the most money that a rectangle can bring in, and the smallest number of places of such a rectangle.

## Limits

- `1 ≤ n ≤ 100`
- `1 ≤ m ≤ 1,000`
- each number is from `-10,000` to `10,000`
