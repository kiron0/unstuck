---
title: Every possible flower bed
level: hard
topic: stacks
added: 2027-01-02T00:12:00+06:00
summary: A garden has some trees. In how many ways can you mark a flower bed with four straight sides and no tree?
time: 1
memory: 256
samples: 2
notes:
  - In the first row alone, there are 3 beds, and in the second row alone, there are 6. Over both rows, there are 3 beds, because they must stay away from the first column.
  - Only the second row is free. It has two small beds and one that covers both fields.
hints:
  - Count the beds by their bottom right corner. How many beds have their corner at a certain field?
  - For one row, write down how many free fields in a row go up from each column. How high can a bed be that reaches from column a to column b?
  - For a fixed right end, add up the smallest heights for all left ends. When you go one column to the right, which of these smallest heights change? Columns with the same smallest height can be kept as one group.
quiz:
  options: [prefix-sums, dynamic-programming, segment-trees]
  tell: >-
    For each right end, a sum of smallest values over all left ends is needed. When a lower value comes, it replaces all higher ones before it.
thinking:
  limits: >-
    The garden has up to 1,000 rows and 1,000 columns, so there can be about 250,000,000,000 beds. They must be counted in groups. Each field may take only a few steps.
  slow: >-
    Go through all pairs of corners, and check each field in between.
  pattern: >-
    For one row, this is a question about a chart of heights. The smallest heights to the left of a column only grow from left to right, so they form groups on a stack.
  build: >-
    For each row, update the heights. A free field adds 1, and a tree sets the height to 0. Then go from left to right with a stack of groups. Each group has a height and a number of left ends. Also keep the sum of height times number. For a new height, remove all groups that are at least as high, and take over their left ends. Put the new group on the stack, and add the sum to the answer.
  corners: >-
    A tree gives a group with the height 0, which stops all beds from going over it. The stack starts empty in each row, but the heights stay. The result can be larger than usual whole numbers in some languages.
complexity:
  time: O(h × w)
  space: O(w)
  why: In each row, each column goes on the stack once and leaves it at most once.
method:
  name: Sum of smallest values with groups on a stack
  spot:
    - Count rectangles or stretches
    - Each one depends on its smallest value
    - All left ends for one right end are needed
  steps:
    - Turn each row into a chart of heights.
    - Keep groups of left ends with the same smallest height.
    - A lower value swallows the higher groups.
    - Keep the sum and add it at each place.
  why: >-
    Each bed has exactly one bottom right corner, so nothing is counted twice. Fix this corner. A bed is given by its left column and its height, and the height can be anything from 1 to the smallest height between the left column and the corner. So the number of beds is the sum of these smallest heights over all left columns. When the corner moves one column to the right, each smallest height becomes the smaller one of its old value and the new height. So all groups that are higher sink to the new height, and the others stay. That is exactly what the stack does, and the sum is corrected with each change.
ways:
  - name: Check all pairs of corners
    time: O(h² × w² × h × w)
    note: Only for tiny gardens. Good for testing.
  - name: Go left from each corner
    time: O(h × w²)
    note: For each field, walk to the left and add the smallest height so far. Short code, but slow for wide gardens.
  - name: Groups on a stack
    time: O(h × w)
    note: The walk to the left is replaced by one sum.
tips:
  - Count things by one special corner or end. Then each one is counted once.
  - Turn a grid into a chart of heights for each row. Many questions about rectangles become questions about one row.
  - If many items have the same value and always change together, keep them as one group with a number.
twists:
  - change: Only square beds count.
    then: For each field, compute the side of the largest square that ends there. It is the number of squares with this corner.
  - change: The largest bed is asked.
    then: The same chart and a stack work, but now look at the width of each height when it leaves the stack.
  - change: Each bed must have at least one tree inside.
    then: Count all rectangles, and subtract the ones without a tree.
practice:
  name: Count Submatrices With All Ones
  url: https://leetcode.com/problems/count-submatrices-with-all-ones/
bug:
  hints:
    - In the samples, trees are only in the first row.
    - Try a garden with one column and three rows, with a tree in the middle. What is the height at the last row in the broken code?
  broken: 'heights[i] += Number(field === ".")'
  fixed: 'heights[i] = field === "." ? heights[i] + 1 : 0'
  why: A tree cuts the column, so counting must start again below it. The broken line goes on with the height from above the tree.
---
A garden has `h` rows with `w` fields each. On some fields there is a tree, and the others are free.

You want to mark one flower bed. It is a rectangle of whole fields, and its sides go along the rows and columns. It can be as small as one field, but there must be no tree in it.

How many different beds are possible?

## Input

The first line has `h` and `w`. Each of the next `h` lines has `w` characters. A `.` is a free field, and a `#` is a tree.

## Output

Print the number of possible beds.

## Limits

- `1 ≤ h, w ≤ 1,000`
