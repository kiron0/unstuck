---
title: Scooters in the city
level: medium
topic: fenwick-trees
added: 2026-12-30T12:20:00+06:00
summary: Scooters stand at the crossings of a city, and their number changes all day. How many are there in a rectangle?
time: 3
memory: 256
samples: 2
notes:
  - First, there are 4 scooters at one crossing and 2 at another one, and the question is about the whole city. Then the 4 become 1, and only this crossing is in the second rectangle.
  - There are no scooters at the start. After the change, there are 5 at the only crossing.
hints:
  - If you know the number of scooters for each rectangle that starts in the upper left corner, how do you get the number for any other rectangle?
  - Four such corner rectangles are enough. But a change at one crossing changes many of them. What do you use for a single row if values change and sums are asked?
  - A Fenwick tree does both for a row in log n steps. Now use the same trick in both directions. Each place in the table keeps the sum of a small block, and both a change and a question touch only about log r × log c places.
quiz:
  options: [stacks, backtracking, strings]
  tell: >-
    Single values change, and sums are asked in between. One plain table makes one of the two slow, so you need a structure that is quick for both.
thinking:
  limits: >-
    The city has up to a million crossings, and there are up to 100,000 events. Adding up a large rectangle for each question takes 100 billion steps.
  slow: >-
    Keep the numbers in a table and add up all crossings in the rectangle for each question. Changes are free then, but questions are slow.
  pattern: >-
    Changes and sums mixed in one row are the work of a Fenwick tree. Rows and columns do not depend on each other, so the idea can be used twice.
  build: >-
    Keep a table with one more row and column than the city. For a change, go up through the rows by adding the lowest bit each time, and in each of these rows, go up through the columns in the same way and add the difference. For the sum of a corner rectangle, go down in both directions and add up what you find. A question needs four corner rectangles. Take the whole one, take away the part above and the part to the left, and add the corner that was taken away twice.
  corners: >-
    An event gives the new number and not the difference, so remember the old number for each crossing. Rows and columns must start at 1, because 0 has no lowest bit. The sum can be larger than a normal integer. If the rectangle touches the upper or left border, some corner rectangles are empty.
complexity:
  time: O(q × log r × log c)
  space: O(r × c)
  why: With 1,000 rows and columns, one change or one corner rectangle touches at most 100 places of the table, and usually far fewer.
method:
  name: Fenwick tree in two directions
  spot:
    - A grid with numbers that change one by one
    - Sums of rectangles are asked in between
    - Rows and columns behave in the same way
  steps:
    - Turn each new value into a difference.
    - Add it in all blocks that contain the place.
    - Get corner sums by walking down in both directions.
    - Put four corner sums together.
  why: >-
    In one direction, each number from 1 to n can be cut into blocks whose lengths are its bits, and each place lies in one block of each larger length. So a beginning of the row is the sum of a few blocks, and a change touches a few blocks. In two directions, each block is a small rectangle, made of one block of rows and one block of columns. A corner rectangle is cut into exactly one such block for each pair, and a crossing lies in exactly the pairs of its own blocks. So both walks can be put inside each other.
ways:
  - name: Add up each rectangle
    time: O(q × r × c)
    note: Good if there are many changes and only small rectangles.
  - name: One Fenwick tree for each row
    time: O(q × r × log c)
    note: Easier to write, and often fast enough for a few hundred rows.
  - name: Fenwick tree in two directions
    time: O(q × log r × log c)
    note: Only one more loop than for a single row.
tips:
  - Write the function for corner rectangles first and test it alone. Most mistakes are in the four parts around it.
  - The lowest bit of i is i & -i. Add it to go up, and take it away to go down.
  - If nothing changes between the questions, a plain table with corner sums is easier and faster.
twists:
  - change: A whole rectangle gets the same number of new scooters, and you ask for one crossing.
    then: Swap the roles. Add at the four corners of the rectangle, and read one corner sum.
  - change: You ask for the largest number in a rectangle.
    then: Largest values cannot be taken away again. Use a segment tree in both directions.
  - change: The city has a billion rows and columns, but only a few crossings are used.
    then: Sort the events by one direction and split them in halves, or number only the rows and columns that are used.
practice:
  name: Forest Queries II
  url: https://cses.fi/problemset/task/1739
bug:
  hints:
    - In the samples, there are no scooters above and to the left of the rectangle at the same time.
    - Draw a rectangle in the middle of the city. Take away everything above it and everything to the left. Which part did you take away twice?
  broken: 'return corner(bottom, right) - corner(top - 1, right) - corner(bottom, left - 1)'
  fixed: 'return corner(bottom, right) - corner(top - 1, right) - corner(bottom, left - 1) + corner(top - 1, left - 1)'
  why: The broken line takes away the part in the upper left corner twice, once with the rows above and once with the columns to the left. It must be added again.
---
A city has `r` streets from west to east and `c` streets from north to south, so there are `r × c` crossings. People can rent electric scooters and leave them at any crossing. In the morning, there are no scooters at all.

During the day, `q` events happen. Either somebody counts the scooters at one crossing, or the company wants to know how many scooters there are in some part of the city.

## Input

The first line has `r`, `c` and `q`. Each of the next `q` lines has one event.

- `1 y x d` means that there are now `d` scooters at the crossing in row `y` and column `x`.
- `2 a b y x` asks for all scooters in the rows `a` to `y` and the columns `b` to `x`.

## Output

For each question, print the number of scooters on its own line. There is at least one question.

## Limits

- `1 ≤ r, c ≤ 1,000`
- `1 ≤ q ≤ 100,000`
- `0 ≤ d ≤ 1,000,000`
- `1 ≤ a ≤ y ≤ r` and `1 ≤ b ≤ x ≤ c`
