---
title: Slabs for the courtyard
level: hard
topic: bitmask-dp
added: 2026-12-30T00:20:00+06:00
summary: A courtyard with some trees gets a floor of slabs, each two squares long. How many patterns are possible?
time: 2
memory: 256
samples: 2
notes:
  - Put one slab into each row. Or put one slab into the top row or the bottom row, and two slabs from top to bottom into the other two rows.
  - The tree in the middle leaves a ring of eight squares. Four slabs can go around it in two ways.
hints:
  - Go through the squares row by row. At each square that is still free, what are the only two ways to cover it?
  - A slab either stays in the row or reaches one square into the next row. So which facts about the finished part can still matter for the rest?
  - For each column, you only need to know if the next square there is already covered. This is one bit for each column. Count the ways for each such pattern of bits, and go on square by square.
quiz:
  options: [greedy, strings, binary-search]
  tell: >-
    One side of the grid is very short. The finished part touches the rest only along a border, and this border has few possible patterns.
thinking:
  limits: >-
    There are up to 500 rows but only 10 columns. So 2 to the power of 10, which is 1,024, is a small number here. The number of rows is far too large to try out all patterns.
  slow: >-
    Take the first free square, try both ways to cover it, and go on by recursion. The number of patterns explodes, even for a courtyard of 8 by 8.
  pattern: >-
    Many different beginnings leave the same border behind. The rest does not care how you got there, so count all of them together.
  build: >-
    Go through the squares from left to right and from top to bottom. Bit c of the border says if the next open square in column c is already covered. At a square with a tree, the bit must be 0, and it stays 0. If the bit is 1, the square is done, and the bit becomes 0 for the square below. If it is 0, there are two ways. A slab down sets bit c to 1 for the square below. A slab to the right sets bit c + 1, if there is such a column and its bit is still 0.
  corners: >-
    No slab may leave the courtyard. For the right side, check the column. For the bottom, take only the border without any bit at the end. A slab that would cover a tree is noticed when you get to the tree. If all squares have trees, there is one way, which is to do nothing.
complexity:
  time: O(R × C × 2^C)
  space: O(2^C)
  why: For each of the R × C squares, you go through all borders once.
method:
  name: Count along a border
  spot:
    - A grid is filled with small pieces
    - One side of the grid has at most about 12 squares
    - Pieces reach only a little into the next row
  steps:
    - Go through the grid square by square.
    - Describe the border between finished and open squares by bits.
    - For each border, add its number of ways to all borders that can follow.
    - At the end, take the border on which nothing sticks out.
  why: >-
    In each pattern, the first square that is still open must be covered by a slab that starts there, because everything before it is finished. It can only go down or to the right. So each pattern is built by exactly one chain of choices, and no pattern is counted twice. After each square, only the bits decide which choices are possible later. So all chains with the same bits can be added up.
ways:
  - name: Try all patterns
    time: exponential
    note: Good for checking up to about 30 squares.
  - name: From row to row
    time: O(R × 4^C)
    note: Test all pairs of borders of two rows. Good for up to about 8 columns.
  - name: From square to square
    time: O(R × C × 2^C)
    note: Each border has at most two ways to go on, so this is the fastest and the shortest one.
tips:
  - If the short side is the number of rows, turn the grid first.
  - Before you write the code, say in one sentence what a bit means before and after each square.
  - If the number of free squares is odd, the answer is 0. This is a good test for your program.
twists:
  - change: There are a billion rows and no trees.
    then: Each row does the same step. Write it as a table for all borders, and use fast powers.
  - change: You also have slabs for a single square.
    then: Add a third choice for an open square. It covers the square and sets no bit.
  - change: You want to use as few slabs as possible, and some squares may stay empty.
    then: Keep the best value for each border in place of the number of ways.
practice:
  name: Counting Tilings
  url: https://cses.fi/problemset/task/2181
bug:
  hints:
    - In the samples, the courtyard is too small or too full for this mistake.
    - You want to put a slab to the right. What if a slab from above already covers the next square?
  broken: 'if (column + 1 < columns) add(border | (bit << 1), count)'
  fixed: 'if (column + 1 < columns && !(border & (bit << 1))) add(border | (bit << 1), count)'
  why: The broken line puts a slab over a square that is already covered from above. So it counts patterns in which two slabs overlap.
---
A courtyard is a grid of squares with `R` rows and `C` columns. On some squares, there is a tree. All other squares get a new floor.

The floor is made of stone slabs. Each slab covers exactly two squares that share a side. Slabs cannot overlap, they cannot cover a tree, and they cannot stick out of the courtyard. You have as many slabs as you need.

In how many ways can you cover all squares without a tree? Two ways are different if some slab lies in a different place.

## Input

The first line has `R` and `C`. Each of the next `R` lines describes one row. A `.` is a free square, and a `#` is a tree.

## Output

Print the number of ways. It can be very large, so print its remainder after dividing by `1,000,000,007`.

## Limits

- `1 ≤ R ≤ 500`
- `1 ≤ C ≤ 10`
