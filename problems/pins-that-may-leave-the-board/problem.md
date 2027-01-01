---
title: Pins that may leave the board
level: medium
topic: union-find
added: 2027-01-01T18:12:00+06:00
summary: You may take a pin if another one is in the same row or column. How many pins can you take away?
time: 2
memory: 256
samples: 2
notes:
  - Take the pin at row 2 and column 8 first, because row 1 also has a pin in column 8. Then take the one at row 1 and column 8, because row 1 still has a pin in column 7. The last two pins are alone in their rows and columns.
  - No two pins share a row or a column, so nothing can be taken.
hints:
  - Connect two pins if they share a row or a column. What can you say about pins that hang together through others?
  - From each group that hangs together, at least one pin must stay. Can you always take all the others? Think about the order.
  - So only the number of groups is needed. Comparing all pairs is too slow. What if each row and each column is a point, and each pin joins its row with its column?
quiz:
  options: [greedy, graphs, matching]
  tell: >-
    Only the number of groups that hang together matters. Each pin joins a row and a column, and union-find counts the groups while you join.
thinking:
  limits: >-
    There are up to 100,000 pins, so there are about 5,000,000,000 pairs. But each pin belongs to only one row and one column. Joining these two takes almost no time.
  slow: >-
    Try all orders in which pins can be taken, and remember the longest one.
  pattern: >-
    The order looks important, but it is not. Inside of a group you can always find a good order, and between groups nothing ever helps. So the question becomes how many groups there are.
  build: >-
    Give each row and each column its own number. For each pin, join the group of its row with the group of its column. At the end, count the groups. Exactly one pin stays in each, so the answer is the number of pins minus the number of groups.
  corners: >-
    Row 3 and column 3 are two different things, although they have the same number. Row numbers can be very large, so use a map to give out small numbers. A single pin is a group too.
complexity:
  time: O(n)
  space: O(n)
  why: Each pin needs one join. With short ways in the groups, a join takes almost constant time.
method:
  name: Join rows and columns with each item
  spot:
    - Items touch through a shared row or column
    - Only the number of groups counts
    - Comparing all pairs is too slow
  steps:
    - Make a point for each row and column.
    - Let each item join its two points.
    - Count the groups that are left.
    - Subtract this from the number of items.
  why: >-
    The last pin of a group can never be taken, because no other pin shares its row or column. So at least one pin stays in each group. Now take a group and walk through it from any pin, always to a pin that shares a row or a column with one seen before. Then take the pins away in the opposite order of this walk. Each pin still has the one from which it was reached, so the rule is kept until only the first pin is left. Two pins are in the same group exactly when their rows and columns hang together through pins, and this is what the joins find out.
ways:
  - name: Try all orders
    time: O(2ⁿ × n²)
    note: With each set of pins only once. Good for testing with few pins.
  - name: Compare all pairs of pins
    time: O(n²)
    note: Join two pins if they share a line. Fine up to some thousands of pins.
  - name: Join rows with columns
    time: O(n)
    note: One join for each pin. The number of pins in a row does not matter.
tips:
  - If many items meet at the same thing, make a point for this thing. Then you do not need all pairs.
  - To keep two kinds of numbers apart, use even numbers for one kind and odd ones for the other.
  - Start with one group for each point, and subtract one for every join that really connects two groups.
twists:
  - change: You want to see the order in which the pins are taken.
    then: Walk through each group, write down the pins, and read this list backwards.
  - change: The pins are in space, and they must share two of three coordinates.
    then: Make a point for each pair of coordinates, and join the three points of each pin.
  - change: Pins are added one after the other, and the answer is needed after each one.
    then: The same joins work. Just print the number of pins minus the number of groups after each pin.
practice:
  name: Most Stones Removed with Same Row or Column
  url: https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/
bug:
  hints:
    - In the samples, no number is used for a row and for a column.
    - One pin is at row 1 and column 2, another one at row 2 and column 5. Do they share a line? What does the broken code think about the number 2?
  broken: 'join(point(row * 2), point(column * 2))'
  fixed: 'join(point(row * 2), point(column * 2 + 1))'
  why: The broken line gives a row and a column with the same number the same point. So pins hang together that do not share any line.
---
A large pin board has `n` pins. Each pin sits at the crossing of a row and a column, and no two pins are at the same place.

You may take a pin away if at least one other pin on the board is in the same row or in the same column at this moment. You can do this as often as you like, in any order.

What is the largest number of pins that you can take away?

## Input

The first line has `n`. Each of the next `n` lines has the row and the column of one pin.

## Output

Print the largest number of pins that you can take away.

## Limits

- `1 ≤ n ≤ 100,000`
- rows and columns are from `1` to `1,000,000,000`
