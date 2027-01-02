---
title: More in common than different
level: easy
topic: bits
added: 2027-01-02T19:14:00+06:00
summary: Compare the shared and the different lamps of two boxes. For how many pairs is the shared number at least as large?
time: 1
memory: 256
samples: 2
notes:
  - For 4 and 5, the shared number is 4 and the different number is 1. For 9 and 8, they are 8 and 1. All other pairs have a smaller shared number, like 4 and 1 with 0 and 5.
  - No two boxes share a lamp, so the shared number is always 0.
hints:
  - Write two numbers in binary, one below the other. Which place decides which of two numbers is larger?
  - Look at the highest lamp that is on in at least one of the two boxes. What if it is on in both? And what if it is on in only one of them?
  - So each box needs only one piece of information. How do you count pairs of equal pieces without comparing all pairs?
quiz:
  options: [hashing, number-theory, tries]
  tell: >-
    Numbers are compared by what they share and where they differ in binary, and only the highest place decides.
thinking:
  limits: >-
    With 200,000 boxes, there are about 20,000,000,000 pairs, which is too many. But there are only 30 different places for the highest lamp.
  slow: >-
    For each pair, compute both numbers and compare them.
  pattern: >-
    In binary, the highest place is worth more than all lower places together. So only the highest lamp of both boxes matters.
  build: >-
    For each box, find the place of its highest lamp. Keep a counter for each place. Each new box makes a good pair with all earlier boxes that have the same highest place. So add the counter to the answer, and then raise it by 1.
  corners: >-
    Two boxes with the same number are a good pair, because nothing is different. The answer can be about 20,000,000,000, which needs a large type. The number 1 has its highest lamp at place 0.
complexity:
  time: O(n)
  space: O(1)
  why: There are only 30 counters, and each box needs a few steps.
method:
  name: Group by the highest binary digit
  spot:
    - AND and XOR of pairs are compared
    - Only larger or smaller is asked
    - Far too many pairs
  steps:
    - Look at the highest place that is in use.
    - See what it means for both sides.
    - Group the numbers by this place.
    - Count pairs inside of the groups.
  why: >-
    Take the highest place where at least one of the two numbers has a lamp on. If both have it on, the shared number has this lamp on. The different number has it off, and it has nothing higher. All lower lamps together are worth less than this one, because 1 + 2 + 4 and so on is always one less than the next power of two. So the shared number is larger. If only one of them has it on, it is the other way round, and the different number is larger. So a pair is good exactly if both numbers have the same highest lamp. Each pair is counted once, when its second box comes.
ways:
  - name: All pairs
    time: O(n²)
    note: Good for testing.
  - name: Groups by the highest lamp
    time: O(n)
    note: One counter for each of the 30 places.
  - name: Sort first
    time: O(n × log(n))
    note: After sorting, each group is a block. A block with c boxes has c × (c - 1) / 2 pairs.
tips:
  - To compare two numbers in binary, look at the highest place where something happens.
  - Count pairs while you read. Each new item meets all earlier items of its group.
  - Use exact ways to find the highest digit. Rounded logarithms are dangerous.
twists:
  - change: The shared number should be smaller than the different number.
    then: Count all pairs and take away the good ones.
  - change: The question is about the lamps that are on in at least one box, and about the different lamps.
    then: The first number is never smaller, because each different lamp is also on in at least one box.
  - change: Groups of three boxes are asked, which share more than any two of them differ.
    then: All three need the same highest lamp. Count the groups of three in each block.
practice:
  name: Rock and Lever
  url: https://codeforces.com/problemset/problem/1420/B
bug:
  hints:
    - In the samples, each number is close to a power of two from above.
    - Take the boxes 4 and 6. Where is the highest lamp of 6, and what is the logarithm of 6?
  broken: 'const highest = Math.round(Math.log2(box))'
  fixed: 'const highest = Math.floor(Math.log2(box))'
  why: The logarithm must be rounded down. With normal rounding, 6 and 7 move into the group of 8, although they belong to 4 and 5.
---
Each of `n` boxes has a row of lamps. The lamps are worth 1, 2, 4, 8 and so on, and the number of a box is the sum of its lamps that are on.

Take two boxes and lay them side by side. You can now compute two numbers:

- The shared number is the sum of all lamps that are on in both boxes.
- The different number is the sum of all lamps that are on in exactly one of the two boxes.

A pair of boxes is good if the shared number is at least as large as the different number. How many good pairs are there?

## Input

The first line has `n`. The second line has the `n` numbers of the boxes.

## Output

Print the number of good pairs.

## Limits

- `1 ≤ n ≤ 200,000`
- the numbers are from `1` to `1,000,000,000`
