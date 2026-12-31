---
title: Boxes from both ends
level: easy
topic: prefix-sums
added: 2026-12-31T13:20:00+06:00
summary: Take exactly k gift boxes, each time from the left or the right end of the row. How much can you carry home?
time: 2
memory: 256
samples: 2
notes:
  - Take the 4 from the left end, and the 5 and the 9 from the right end. This makes 18. Two boxes from the left and one from the right make only 17.
  - The two best boxes are both at the right end, so nothing is taken from the left.
hints:
  - The order of your steps does not matter. What do the boxes that you took look like in the end?
  - They are some boxes at the left end and the rest of the k boxes at the right end. So there are only k + 1 different results. How can you go from one of them to the next one?
  - Start with k boxes from the right end. Then give back the innermost one of them, and take one more box from the left. The total changes by just two numbers.
quiz:
  options: [greedy, dynamic-programming, heaps]
  tell: >-
    It looks like a game with many choices, but only the number of boxes from the left end counts. The totals of beginnings and ends give all results quickly.
thinking:
  limits: >-
    There are up to 200,000 boxes. With two choices in each step, there are 2 to the power of k ways to go, which is hopeless. Even adding up k boxes for each of the k + 1 results takes up to about 40,000,000,000 steps. One walk is fine.
  slow: >-
    Try each number of boxes from the left, from 0 to k, and add up all boxes that you get. This is right, and it works for a few thousand boxes.
  pattern: >-
    Different orders lead to the same boxes. If you take i boxes from the left end, the other k - i come from the right end, and that is all there is to decide. Two results next to each other differ in only two boxes.
  build: >-
    Add up the last k boxes. This is the result for nothing from the left. Then move the number for the left side up one by one. Each time, add the next box from the left, and subtract the box at the inner end of the right part. Remember the best total, and change it only if the new total is strictly larger.
  corners: >-
    All k boxes can come from the left, so the walk must include k itself. If k is n, you take everything, and every split gives the same total, so the answer for the left side is 0. The total can be 200,000,000,000,000, which is too large for 32 bits.
complexity:
  time: O(n)
  space: O(1)
  why: The first total needs k steps, and each of the k changes needs two more. Reading the row takes n steps.
method:
  name: Swap one from the right for one from the left
  spot:
    - Items can be taken only from the two ends
    - The number of items is fixed
    - The order of the steps does not change the result
  steps:
    - Describe the result by one number, the count from the left.
    - Add up the case with nothing from the left.
    - Go to the next case by changing two items.
    - Keep the best total on the way.
  why: >-
    After k steps, the boxes that are left stand next to each other, because only end boxes were taken. So the taken ones are the first i boxes and the last k - i boxes for some i from 0 to k, and each of these cases is possible. The walk looks at every i once. From i - 1 to i, exactly box i comes in and the innermost box of the right part goes out, so the running total is always the true one. Going from small to large i, with a change only for a strictly larger total, gives the smallest i among the best.
ways:
  - name: Add up each split
    time: O(k²)
    note: One loop for the split and one for the boxes. Good for testing.
  - name: Totals of beginnings and ends
    time: O(n)
    note: Prepare the sums of the first i and of the last i boxes, and add one of each. A bit more memory, but it also works if the numbers from both sides are limited.
  - name: Window that stays behind
    time: O(n)
    note: The n - k boxes that stay are a window in the middle. Find the window with the smallest sum. This is the same idea seen from the other side.
tips:
  - If a process has many ways to go, look at what is left at the end. Often, different ways lead to the same result.
  - Always taking the larger end box is a trap. A small box at the end can hide a very large one behind it.
  - When you slide from one case to the next one, write down which item comes in and which one goes out, with the first and the last case as a check.
twists:
  - change: You may take at most k boxes, and boxes can have negative values.
    then: Keep the best total of the first 0 to i boxes and the same for the right side, and combine them for each split.
  - change: Two people take turns, and each of them wants as much as possible.
    then: Now the order does matter. Use a table over all stretches that can be left.
  - change: The value of a box is multiplied by the number of the step in which you take it.
    then: The order matters again, so use a table with the number of boxes taken from each side.
practice:
  name: Maximum Points You Can Obtain from Cards
  url: https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/
bug:
  hints:
    - In the samples, at least one box in the best choice comes from the right end.
    - The boxes are 9, 9, 1 and 1, and you take two. Which splits does the loop look at?
  broken: 'for (let left = 1; left < k; left++) {'
  fixed: 'for (let left = 1; left <= k; left++) {'
  why: The broken loop stops one split too early. It never looks at the case in which all k boxes come from the left end.
---
A shop has its birthday and puts `n` gift boxes in a long row. Each box shows its value.

As the lucky visitor of the day, you may take exactly `k` boxes, one after another. But there is a rule. Each time, you can only take the box at the left end or the box at the right end of the row that is still there.

You want to carry home as much value as possible.

## Input

The first line has `n` and `k`. The second line has the `n` values of the boxes, from left to right.

## Output

Print two numbers on one line, the largest possible total value and the number of boxes that you take from the left end for it. If different numbers from the left end give the same largest total, print the smallest one.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- each value is from `1` to `1,000,000,000`
