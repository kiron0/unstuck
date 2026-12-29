---
title: Room for the tent
level: hard
topic: stacks
added: 2026-12-29T11:17:00+06:00
summary: Trees stand all over a park. How large is the largest rectangle without a tree, where the festival tent can stand?
time: 2
memory: 256
samples: 2
notes:
  - The tent covers two rows and three columns in the lower left corner of the park.
  - The only free places are single squares.
hints:
  - Fix the lower edge of the tent to one row. Each column then has some free squares above this row, up to the next tree. What does the row look like if you draw these numbers as bars?
  - Now you look for the largest rectangle under a row of bars. The lowest bar inside this rectangle decides its height. How far can a bar reach to the left and to the right?
  - Keep a stack of bars that get higher and higher. A lower bar ends all higher ones, and each of them gives one rectangle. The lower bar then begins where the first of them began.
quiz:
  options: [bits, union-find, shortest-paths]
  tell: >-
    For each bar, you need the next lower bar on both sides. That is exactly what falls out when bars are kept in order.
thinking:
  limits: >-
    The park has up to 1,000,000 squares, so you can visit each square a few times. But there are about 250 billion different rectangles.
  slow: >-
    Try each pair of rows and walk along the columns. With 1,000 rows and 1,000 columns, that is about 500 million steps. It is close, but too slow in many languages.
  pattern: >-
    From one row to the next, each bar grows by one or falls to zero. So the bars cost nothing extra. For one row of bars, a stack finds all important rectangles in a single pass, because each bar is put on it once and taken away once.
  build: >-
    Go through the park from top to bottom and update the bars. In each row, go from left to right with an empty stack of bars. Each entry has a height and the column where it begins. While the last bar is higher than the new one, take it away and measure its rectangle, from its beginning to the current column. The new bar begins where the last removed bar began. Behind the last column, add a bar with height 0.
  corners: >-
    Without the bar of height 0 at the end, bars that never meet a lower one are forgotten. The stack must be empty at the start of each row. If a tree stands on each square, the answer is 0.
complexity:
  time: O(n × m)
  space: O(m)
  why: In each row, every bar goes on the stack once and leaves it once.
method:
  name: Bars and a rising stack
  spot:
    - The largest rectangle in a grid or under a row of bars
    - The lowest item of a stretch decides its value
    - Each item needs the next smaller one on both sides
  steps:
    - Turn each row of the grid into a row of bars.
    - Keep a stack of bars that get higher from bottom to top.
    - Let each new bar remove all higher bars, and measure them.
    - Let the new bar begin where the last removed one began.
  why: >-
    The best rectangle cannot grow, so it touches a tree or the edge of the park on each side. Look at the row of its lower edge. One of its bars is exactly as high as the rectangle. If there are several, take the first one. The rectangle ends where a lower bar comes, and this is true on both sides. The stack removes a bar exactly when the first lower bar comes from the right, and its beginning lies directly behind the last lower bar on the left. So this rectangle is measured.
ways:
  - name: Each pair of rows
    time: O(n² × m)
    note: Store for each column if it is free between both rows. Fine up to about 300 rows.
  - name: Each bar walks to both sides
    time: O(n × m²)
    note: Simple, but slow when the park has few trees.
  - name: Bars and a rising stack
    time: O(n × m)
    note: The usual way.
tips:
  - Solve the row of bars first, and test it alone. The grid is then only a loop around it.
  - A bar of height 0 at the end empties the stack for you. This saves a second loop.
  - Store where a bar begins, and not where it stands. After a removal, these are different places.
twists:
  - change: The tent must be a square.
    then: Then the smallest of three neighbours is enough, without a stack.
  - change: How many rectangles without a tree are there at all?
    then: Keep the same stack, and store for each column how many rectangles end there.
  - change: Trees fall one after another, and you need the answer each time.
    then: Go backwards and plant the trees again. Then the largest place only gets smaller.
practice:
  name: Maximum Building I
  url: https://cses.fi/problemset/task/1147
bug:
  hints:
    - In the samples, the best rectangle begins at its lowest bar.
    - A low bar comes after a higher one. Where can its rectangle begin?
  broken: 'start = col'
  fixed: 'start = from[size]'
  why: The broken line lets each bar begin in its own column. But a low bar can also reach to the left, under all the higher bars that it has just removed.
---
A festival needs a place for a large tent in a park. You have a map of the park with `n` rows and `m` columns. Each square is free or has a tree on it.

The tent covers a rectangle of whole squares, and there cannot be a tree on any of them. How many squares can the tent cover at most?

## Input

The first line has `n` and `m`. Each of the next `n` lines has `m` characters. A `.` is a free square, and a `#` is a square with a tree.

## Output

Print the largest number of squares. If there is no free square, print `0`.

## Limits

- `1 ≤ n, m ≤ 1,000`
