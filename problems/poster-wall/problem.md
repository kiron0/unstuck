---
title: Poster wall
level: easy
topic: prefix-sums
added: 2026-12-29T08:17:00+06:00
summary: Hundreds of thousands of posters are glued over each other. Find the thickest place, and how large it is.
time: 2
memory: 256
samples: 2
notes:
  - All three posters lie over each other on the two cells in the lower right corner.
  - No cell has two posters. One layer covers three cells.
hints:
  - First think of a single row, with posters from cell c1 to cell c2. Do you really have to touch every cell in between?
  - It is enough to note where a poster begins and where it is over. A running total then gives the number of posters on each cell.
  - On a wall, one poster needs four notes, one for each corner. Then build running totals along the rows, and after that along the columns.
quiz:
  options: [stacks, heaps, binary-search]
  tell: >-
    Very many rectangles are added first, and all questions come afterwards. So note only the changes at the corners, and add them up once.
thinking:
  limits: >-
    200,000 posters, and each one can cover a million cells. But the wall itself has only a million cells, so a few passes over the wall are fine.
  slow: >-
    For each poster, add one to all of its cells. With large posters, that is up to 200 billion steps.
  pattern: >-
    All cells inside a poster change in the same way. Something new happens only at its borders. If you store the change from one cell to the next in place of the value, a whole row of a poster needs only two notes. Do the same from row to row, and a whole poster needs only four.
  build: >-
    Make a table with one extra row and column. For each poster, add 1 at its upper left corner. Subtract 1 right of the upper right corner and below the lower left one. Add 1 again below and right of the lower right corner. Then go through the table and add up along the rows and the columns. While you go, keep the largest number and count how often it appears.
  corners: >-
    The notes lie one cell behind the poster, so the extra row and column are needed at the edge of the wall. The fourth note is a plus, because the area behind that corner has been subtracted twice. The largest number is always at least one, since there is at least one poster.
complexity:
  time: O(k + n × m)
  space: O(n × m)
  why: Each of the k posters needs four notes. Then the wall is visited once.
method:
  name: Note the changes, add up at the end
  spot:
    - Many ranges or rectangles get the same amount added
    - All questions come after all changes
    - The area itself is small enough to visit
  steps:
    - Note a plus where a rectangle begins and a minus right behind its end.
    - In two directions, use all four corners with changing signs.
    - Build running totals along the rows and then along the columns.
    - Read the final values.
  why: >-
    After the running totals, a note at some corner counts for every cell below and to the right of it. For a cell inside the poster, that is only the first note, so it gets 1. For a cell right of it or below it, the first note and one minus cancel out. For a cell that is both below and right, there are two plus and two minus. So exactly the cells of the poster get 1, and different posters simply add up.
ways:
  - name: Paint every cell
    time: O(k × n × m)
    note: Only for small posters.
  - name: Two notes for each row of a poster
    time: O(k × n + n × m)
    note: Already much better, but still 200 million steps here.
  - name: Four notes for each poster
    time: O(k + n × m)
    note: The size of the posters does not matter any more.
tips:
  - Running totals and noted changes are opposites. One makes questions cheap, the other makes changes cheap.
  - Draw one poster on paper and write the four signs at its corners.
  - An extra row and column at the end costs little and avoids many special cases.
twists:
  - change: The wall has a side of a billion cells, but there are only 1,000 posters
    then: Only the borders matter. Number the different coordinates in order, and use a table with at most 2,000 by 2,000 parts.
  - change: Questions come between the posters
    then: Use a Fenwick tree in two directions, with the same four notes.
  - change: How large is the area with exactly two layers?
    then: Count this number in place of the largest one, in the same last pass.
practice:
  name: Cluttered Paper
  url: https://atcoder.jp/contests/typical90/tasks/typical90_ab
bug:
  hints:
    - In the samples, every poster reaches the right or the lower edge of the wall.
    - Look at a cell that is below and to the right of a poster. What do the four notes add up to?
  broken: 'change[r2 * width + c2]--'
  fixed: 'change[r2 * width + c2]++'
  why: The cells behind the lower right corner have lost one twice, for the side and for the bottom. The fourth note must give one back.
---
A wall in the city has `n` rows and `m` columns of cells. Over the years, `k` posters have been glued onto it. Each poster is a rectangle that covers whole cells, and new posters are simply glued over the old ones.

Find the place where the most posters lie over each other. Print how many posters there are, and how many cells have this number of posters.

## Input

The first line has `n`, `m` and `k`. Each of the next `k` lines has `r1`, `c1`, `r2` and `c2`. The poster covers all cells from row `r1` to row `r2` and from column `c1` to column `c2`, both included. Row `1` is at the top, and column `1` is on the left.

## Output

Print the largest number of posters on one cell, and the number of cells with so many posters.

## Limits

- `1 ≤ n, m ≤ 1,000`
- `1 ≤ k ≤ 200,000`
- `1 ≤ r1 ≤ r2 ≤ n`
- `1 ≤ c1 ≤ c2 ≤ m`
