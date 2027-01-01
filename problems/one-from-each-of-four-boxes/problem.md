---
title: One from each of four boxes
level: medium
topic: hashing
added: 2027-01-01T19:18:00+06:00
summary: Take one number from each of four boxes, so that the sum is exactly s. How many ways are there?
time: 2
memory: 256
samples: 2
notes:
  - One way is 1 + 3 + 0 + 6, and the other one is 2 + 5 + 4 - 1. Both give 10.
  - The only sum is 1 + 2 + 3 + 4 = 10, and this is not 11.
hints:
  - With one box, you would just look for s. With two boxes, you would take a number from the first one and look for the missing part. Can you turn four boxes into two?
  - All sums of the first two boxes are like one larger box. So are the sums of the last two. How many sums are in each of them?
  - Write down how often each sum of the first two boxes appears. Then go through the sums of the last two boxes, and look up how often the missing part appears.
quiz:
  options: [two-pointers, binary-search, dynamic-programming]
  tell: >-
    Four choices are split into two halves of two. One half is stored in a map with counts, and each item of the other half asks for its missing part.
thinking:
  limits: >-
    With 1,000 numbers in each box, there are 1,000,000,000,000 choices. But two boxes together have only 1,000,000 sums. Going through 1,000,000 sums twice is fast.
  slow: >-
    Use four loops, one for each box, and count the sums that are right.
  pattern: >-
    The sum of four numbers is the sum of two pairs. The two pairs know nothing about each other except for their sums. So it is enough to know how often each sum appears on one side.
  build: >-
    Go through all pairs of the first two boxes, and count their sums in a map. Then go through all pairs of the last two boxes. For a pair with the sum p, the other side must give s - p. Add the count of this sum to the answer.
  corners: >-
    The same number can be in a box several times, and each copy counts as a choice of its own. The same sum can come from many pairs, so the map must count and not only note that the sum exists. Numbers can be negative. The answer can be as large as 1,000,000,000,000.
complexity:
  time: O(n²)
  space: O(n²)
  why: Each half has n × n pairs, and each pair needs one step in the map.
method:
  name: Split the choices into two halves
  spot:
    - A fixed number of choices is made
    - Their sum must have an exact value
    - All choices together are far too many
  steps:
    - Split the groups into two halves.
    - Count the sums of one half in a map.
    - Go through the sums of the other half.
    - Look up the missing part and add its count.
  why: >-
    Each choice from four boxes is a pair from the first two boxes together with a pair from the last two. Its sum is s exactly when the sum of the first pair is s minus the sum of the second pair. So for each second pair, the number of fitting first pairs is the count of this value in the map. Adding these counts over all second pairs counts each right choice exactly once, because its second pair comes up exactly once.
ways:
  - name: Four loops
    time: O(n⁴)
    note: For about 20 numbers in each box. Good for testing.
  - name: Three loops and a map
    time: O(n³)
    note: Choose three numbers and look up the last one. Still too slow for 1,000 numbers.
  - name: Two halves and a map
    time: O(n²)
    note: The work is the same on both sides, which is why this split is the best.
tips:
  - Split the work so that both halves are equally large. Then the sum of both is as small as possible.
  - If different choices can have the same sum, store counts.
  - If the map needs too much memory, sort the sums of both halves and walk through them from opposite ends.
twists:
  - change: There are six boxes with 200 numbers each.
    then: Split them into three and three. Each half has 8,000,000 sums, so sort them or use a compact table.
  - change: The sum closest to s is asked.
    then: A map cannot look for close values. Sort the sums of both halves and use two fingers.
  - change: The four numbers come from the same box, at four different places.
    then: Go through the places from left to right. For each place, first use it as the third number, and only after that add it to the pairs.
practice:
  name: 4Sum II
  url: https://leetcode.com/problems/4sum-ii/
bug:
  hints:
    - In the samples, all sums of the first two boxes are different.
    - Let the first box have 1 and 2, and the second one too. The sum 3 comes from two pairs. What does the map say about it in the broken code?
  broken: 'counts.set(a + b, 1)'
  fixed: 'counts.set(a + b, (counts.get(a + b) ?? 0) + 1)'
  why: Several pairs can have the same sum, and each of them gives its own choices. The broken line only notes that the sum exists.
---
There are four boxes, and each of them has `n` cards. Each card has a number on it. Cards in the same box can have the same number, but they are still different cards.

You take one card from each box. In how many ways can you do this, so that the sum of the four numbers is exactly `s`?

## Input

The first line has `n` and `s`. Each of the next four lines has the `n` numbers of one box.

## Output

Print the number of ways.

## Limits

- `1 ≤ n ≤ 1,000`
- all numbers and `s` are from `-1,000,000,000` to `1,000,000,000`
