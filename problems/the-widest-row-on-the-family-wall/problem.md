---
title: The widest row on the family wall
level: medium
topic: trees
added: 2026-12-31T09:20:00+06:00
summary: A family tree is painted on a wall, and each row has twice as many spots as the one above. How wide is the widest row?
time: 2
memory: 512
samples: 2
notes:
  - In the last row, the pictures are on the first and the fourth spot. The two empty spots between them count too.
  - Each row has only one picture.
hints:
  - Give each spot in a row a number from the left, beginning with 0. If a picture is on spot s, on which spots of the next row are the pictures below it?
  - They are on 2 × s and 2 × s + 1. So you can go row by row, and the width is the last number minus the first one plus 1. What goes wrong if the tree has 1,000 rows?
  - The numbers get gigantic, although the widths stay small. But only differences matter. So in each row, subtract the number of the first picture from all of them.
quiz:
  options: [queues, bits, binary-search]
  tell: >-
    The question is about whole rows of a structure with branches. So visit it row by row, and give each place a number that can be computed from the place above.
thinking:
  limits: >-
    There are up to 200,000 pictures, and there can be as many rows. The last row could then have 2 to the power of 200,000 spots. So you cannot draw the wall, and you cannot even store the plain numbers of the spots.
  slow: >-
    Compute the exact number of each spot with a type for huge numbers. This is right, but with thousands of rows, each number has thousands of digits.
  pattern: >-
    If you move a whole row to the left by the same amount, all distances in it stay the same, and in all rows below too. So each row can begin at 0.
  build: >-
    Keep a list with the pictures of one row, from left to right, and the number of the spot for each. Its width is the last number minus the first one plus 1. To get the next row, go through the list. For each picture, subtract the first number, double the result, and add the left picture with this number and the right picture with one more. Go on until a row is empty.
  corners: >-
    Empty spots between two pictures count, but not those outside. One side can be missing everywhere. The rows must be in order from left to right, and this happens by itself if you add the left picture first. The widest row does not have to be the last one, nor the one with the most pictures.
complexity:
  time: O(n)
  space: O(n)
  why: Each picture is added to one row and visited once.
method:
  name: Row by row with moved numbers
  spot:
    - A question about levels of a tree
    - Gaps count as well
    - Numbers of places double with each level
  steps:
    - Keep one level as a list from left to right.
    - Give each place a number.
    - Move the level so that it starts at 0.
    - Compute the numbers of the next level.
  why: >-
    On the wall, the spots below s are 2 × s and 2 × s + 1. If two pictures have the distance d, the pictures below them have a distance of 2 × d, or 1 more or less. So distances only depend on distances, and not on the numbers themselves. That is why you may subtract the same number from a whole row. After moving, the largest number is the width minus 1. As the widths are limited, all numbers stay small enough to be exact.
ways:
  - name: Exact numbers of any length
    time: O(n × rows)
    note: With BigInt or in Python. Good for testing.
  - name: Depth first, with the first spot of each row
    time: O(n)
    note: Remember for each row the number of its first picture, and compare all others with it. The numbers must be moved here too.
  - name: Row by row with moved numbers
    time: O(n)
    note: Two short lists, and each row begins at 0.
tips:
  - If numbers grow very fast but only their differences count, subtract something in each round.
  - Doubles are exact only up to about 9,000,000,000,000,000. After about 53 rows, plain numbers of spots are wrong without any warning.
  - To go through a tree row by row, two lists are enough. You do not need a real queue.
twists:
  - change: Only pictures count for the width, and not the empty spots.
    then: Take the length of the list for each row.
  - change: You want to see only the first picture of each row, as if you stood on the left side.
    then: Go row by row in the same way, and take the first entry of each list.
  - change: Each person can have three pictures below.
    then: Use 3 × s, 3 × s + 1 and 3 × s + 2. The numbers grow even faster, so moving is even more important.
practice:
  name: Maximum Width of Binary Tree
  url: https://leetcode.com/problems/maximum-width-of-binary-tree/
bug:
  hints:
    - In the samples, there are only a few rows, so all numbers stay small.
    - How large is the number of a spot in row 60? Can a double tell it apart from the next one?
  broken: 'const start = 0'
  fixed: 'const start = row[0][1]'
  why: The broken line never moves a row. After more than 53 rows, the numbers of the spots are too large to be exact, and two neighbours can get the same number.
---
A family paints its tree on a very large wall. The oldest person is in the first row, alone on a single spot. Each spot has exactly two spots below it, one to the left and one to the right. So each row has twice as many spots as the row above, and they stand side by side without gaps.

Below each picture, there can be a picture on the left spot, on the right spot, on both, or on none. Many spots stay empty.

The width of a row is the number of spots from its first picture to its last one, with both of them and all empty spots in between. How wide is the widest row?

## Input

The first line has `n`, the number of pictures. Picture 1 is the oldest person. Each of the next `n` lines is about one picture, in the order from 1 to `n`. It has the number of the picture on the left spot below it and the number of the one on the right spot. A `0` means that the spot is empty.

## Output

Print the width of the widest row.

## Limits

- `1 ≤ n ≤ 200,000`
- the answer is at most `1,000,000,000`
