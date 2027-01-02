---
title: The last walk across the ice
level: hard
topic: union-find
added: 2027-01-02T17:20:00+06:00
summary: Each day, one square of ice melts. On how many days can you still walk from shore to shore?
time: 1
memory: 256
samples: 2
notes:
  - After 2 days, the right column is still frozen from top to bottom. On day 3, its upper square melts, and nothing connects both shores any more.
  - Each row has only one square. After the first day, one row is open water.
hints:
  - For one fixed day, you could search for a way over the ice. Do you need this for each day?
  - Ice that breaks apart is hard to follow. What if you watch the film backwards?
  - Backwards, squares freeze one by one, and areas only grow together. How can you see at once that an area touches both shores?
quiz:
  options: [graphs, binary-search, shortest-paths]
  tell: >-
    Links disappear in a known order. Seen backwards, groups only join, and you ask if two places are in the same group.
thinking:
  limits: >-
    There are up to 200,000 squares and as many days. A search over all squares for each day could take 40,000,000,000 steps.
  slow: >-
    After each day, search from the upper shore over all ice, and see if you reach the lower shore.
  pattern: >-
    All days are known from the beginning. So you can go through them in the opposite order, and then nothing is ever taken away.
  build: >-
    Begin with a lake without any ice. Use one point for each square and two more points for the shores. Go through the days from the last one to the first one. In each step, let the square of this day freeze. Join it with each frozen neighbour above, below, left and right. If it is in the first row, join it with the upper shore. If it is in the last row, join it with the lower shore. As soon as both shores are in the same group, stop. The day before the one you have just undone is the answer.
  corners: >-
    With one row, each square touches both shores. With one column, the first melted square ends everything, so the answer is 0. The last square of a row and the first one of the next row have neighbouring numbers, but they are not neighbours on the lake.
complexity:
  time: O(r × c)
  space: O(r × c)
  why: Each square is joined at most 6 times. With short paths, a join costs almost nothing.
method:
  name: Film backwards, groups that join
  spot:
    - Things are removed in a known order
    - The question is whether two sides are connected
    - It is once yes and then always no
  steps:
    - Begin at the end, with everything removed.
    - Put the items back one by one.
    - Join each one with its neighbours.
    - Stop when both sides are in one group.
  why: >-
    After the same number of days, the lake in the film backwards is the same as the real one, so the answer does not depend on the direction. At each moment, two points are in the same group exactly if there is a way over ice between them, because we join exactly the neighbours that are both frozen. The two shores are points too, so a way from shore to shore exists exactly if they are in one group. More ice never destroys a way. So in the film backwards, the answer is first always no and then always yes. The first yes belongs to the last real day on which you can cross.
ways:
  - name: A search for each day
    time: O((r × c)²)
    note: Good for testing.
  - name: Guess the day
    time: O(r × c × log(r × c))
    note: If you can cross on some day, you could on each day before. So halve the days, with one search for each guess.
  - name: Backwards with groups
    time: O(r × c)
    note: One walk through the days.
tips:
  - Groups can only be joined easily, not split. So turn removals into additions.
  - Use an extra point for a whole side. Then one question is enough in place of many.
  - In a flat list for a grid, check the edges of each row before you take a neighbour.
twists:
  - change: You may also walk to squares that touch only at a corner.
    then: Join each square with all 8 neighbours.
  - change: You want to know for each day how many separate pieces of ice there are.
    then: Backwards, add 1 for each new square, and take away 1 for each join of two different groups.
  - change: The order of melting is not known in advance.
    then: Look at the water in place of the ice. You cannot cross exactly if water reaches from the left side to the right side, where corners count too. And water only grows.
practice:
  name: Last Day Where You Can Still Cross
  url: https://leetcode.com/problems/last-day-where-you-can-still-cross/
bug:
  hints:
    - In the samples, a wrong neighbour does not change the answer.
    - Take 2 rows with 3 squares. Is the last square of row 1 beside the first square of row 2?
  broken: 'if (y < 0 || y >= rows) continue'
  fixed: 'if (y < 0 || y >= rows || x < 0 || x >= columns) continue'
  why: In the flat list, the end of a row is followed by the beginning of the next row. The broken line joins these two squares, although they are on different sides of the lake.
---
A lake is completely frozen. Seen from above, it has `r` rows with `c` squares of ice each. The upper shore is above the first row, and the lower shore is below the last row.

Now it gets warm. Each day, exactly one square melts, and you know the order. At the end, all ice is gone.

You can walk from a square to the next one above, below, to the left or to the right, if both are still frozen. You can begin at any square of the first row, and you want to reach any square of the last row.

What is the largest number of days after which this is still possible?

## Input

The first line has `r` and `c`. Then `r × c` lines follow. Line number `i` has `y` and `x`, the row and the column of the square that melts on day `i`.

## Output

Print the number of days. If you cannot cross after the first day, print 0.

## Limits

- `1 ≤ r, c`
- `r × c ≤ 200,000`
- each square melts exactly once
