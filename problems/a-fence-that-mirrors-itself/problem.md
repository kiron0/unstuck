---
title: A fence that mirrors itself
level: medium
topic: dynamic-programming
added: 2026-12-31T00:30:00+06:00
summary: A fence should show the same colours from both ends. What is the smallest number of planks that you have to add?
time: 1
memory: 256
samples: 2
notes:
  - Add a plank with the colour 3 at the right end. Then the fence is 3 1 2 1 3.
  - Add 2 and 1 at the right end, for example. The fence is then 1 2 3 2 1.
hints:
  - Look only at the first and the last plank. What can you do if they have the same colour?
  - If they are different, one of them needs a new partner at the other end. There are two choices. What is left to solve after each of them?
  - A shorter piece of the fence is left each time. Compute the answer for all pieces, from short to long. For equal ends, take the answer of the inner piece. Otherwise, take the better one of two pieces and add 1.
quiz:
  options: [greedy, two-pointers, strings]
  tell: >-
    Each step takes something away from one of the two ends, and a piece in the middle is left. The same pieces come up again and again, so their answers are stored.
thinking:
  limits: >-
    The fence has up to 3,000 planks, so there are about 4,500,000 pieces. A fixed number of steps for each piece is fine. Trying both choices again and again would need far too many steps.
  slow: >-
    Write a function for a piece that calls itself for the smaller pieces. Without storing results, the number of calls doubles again and again. This is fine for about 20 planks.
  pattern: >-
    The outermost planks must be equal in the end. So one decision about the two ends is enough, and the rest is the same task for a shorter piece.
  build: >-
    Let the left end go from the last plank to the first one. For each left end, let the right end go from there to the right. Then the answers for all pieces inside are already known. One row of numbers is enough. It holds the answers for the last left end, and you overwrite it step by step. Keep the value of the inner piece in an extra variable, before it is overwritten.
  corners: >-
    A piece with one plank or no plank needs nothing. If the fence already mirrors itself, the answer is 0. The colours can be large numbers, but they are only compared.
complexity:
  time: O(n²)
  space: O(n)
  why: There are about n² / 2 pieces, and each one takes a few steps. Only one row is stored.
method:
  name: Pieces from the inside to the outside
  spot:
    - Something must look the same from both ends
    - Decisions are made at the two ends
    - What is left is a piece in the middle
  steps:
    - Give very short pieces their answer.
    - Go from short pieces to long ones.
    - For equal ends, use the inner piece.
    - Otherwise, drop one end and add its price.
  why: >-
    Look at a best finished fence for a piece. If both ends of the piece are equal, they can be partners. Any other solution can be changed so that they are partners without adding more planks. If they are different, they cannot both be at the outside. So one of them stands further in, and the other one has a new plank as its partner. Take both away. What is left is a finished fence for the piece without this end, and it uses one new plank less. So the best answer is 1 plus the better one of the two shorter pieces.
ways:
  - name: Call the function again and again
    time: O(2ⁿ)
    note: Shows the idea. With stored results, it becomes fast.
  - name: Compare the fence with itself backwards
    time: O(n²)
    note: The longest shared row of both can stay without new partners. The answer is n minus its length.
  - name: One row for all pieces
    time: O(n²)
    note: Little memory, and only one extra variable.
tips:
  - Planks that find a partner in the fence cost nothing. So the answer is the number of planks minus the longest row of planks that mirrors itself.
  - If you shrink a table to one row, write down which old value each place holds at each moment. Most mistakes happen here.
  - Test with two equal colours at different distances, like 1 2 1 3 and 3 1 2 1. A wrong choice of the end shows up at once.
twists:
  - change: You can only take planks away.
    then: The answer is the same number. Instead of adding a partner, you remove the plank without a partner.
  - change: Each colour has its own price.
    then: Add the price of the new plank and not 1. The steps stay the same.
  - change: You may only add planks at the left end.
    then: Find the longest beginning that mirrors itself. All other planks need a partner in front.
practice:
  name: Minimum Insertion Steps to Make a String Palindrome
  url: https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/
bug:
  hints:
    - In the samples, it is always best to add new planks at the right end.
    - Take the fence 1 2 1 3. Where would you add a plank?
  broken: 'need[right] = colours[left] === colours[right] ? inner : 1 + old'
  fixed: 'need[right] = colours[left] === colours[right] ? inner : 1 + Math.min(old, need[right - 1])'
  why: The broken line always gives the left plank a new partner. But sometimes the right plank should get one. In the fence 1 2 1 3, one new plank at the left end is enough.
---
A family builds a fence from coloured planks. The colours are written as numbers. The finished fence should mirror itself. This means that you see the same row of colours when you walk along it from the left or from the right.

The planks that already stand cannot be moved or taken away. But you can add new planks of any colour at any place, also between two old ones or at the ends.

What is the smallest number of new planks?

## Input

The first line has `n`. The second line has the colours of the planks from left to right.

## Output

Print the smallest number of planks that you have to add.

## Limits

- `1 ≤ n ≤ 3,000`
- each colour is from `1` to `1,000,000,000`
