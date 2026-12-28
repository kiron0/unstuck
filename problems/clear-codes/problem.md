---
title: Clear codes
level: hard
topic: dynamic-programming
added: 2026-12-28T21:29:00+06:00
summary: Count the numbers from a to b in which neighbouring digits are always at least d apart.
time: 2
memory: 256
samples: 2
notes:
  - All nine numbers with one digit are clear. Of the others, 13, 14, 15, 16, 17, 18, 19 and 20 work, but 10, 11 and 12 do not.
  - Nothing is required with d = 0, so every number counts.
hints:
  - You cannot visit every number. But when you know the first digits of a number, what do you need to know to choose the rest?
  - Only the last chosen digit and the number of open places matter. How many clear endings are there for each pair?
  - Count the clear numbers below a border. Walk along the digits of the border, place a smaller digit at each position, and look up how many clear endings follow. The answer is the difference of two borders.
quiz:
  options: [binary-search, number-theory, fast-powers]
  tell: >-
    The range is huge, but a number has only 16 digits. A rule about digits means that you build numbers digit by digit, and the past fits into one small state. This is called digit DP.
thinking:
  limits: >-
    The numbers go up to `10^15`, so a loop over them is out. But each one has at most 16 digits. Anything that depends on digits is tiny.
  slow: >-
    Go through all numbers from `a` to `b` and compare neighbouring digits. Millions of numbers share the same ending, and you check that ending again each time.
  pattern: >-
    Two starts with the same last digit have exactly the same clear endings. So the state is the last digit and the number of places left. That is 160 states, and each one is a sum over ten next digits.
  build: >-
    Counting "from `a` to `b`" is awkward. Count "below a border" twice and subtract. Below the border, a number is either shorter, or it is equal to the border up to some place and smaller there. After that place, all digits are free, and the table has the count.
  corners: >-
    Shorter numbers must not start with `0`. When the border itself breaks the rule, stop there, because everything that follows would start with the same broken digits. Use `b + 1` as the upper border, so that `b` counts too.
complexity:
  time: O(16 × 10 × 10)
  space: O(16 × 10)
  why: The table has one count for each length and first digit.
practice:
  name: Classy Numbers
  url: https://codeforces.com/problemset/problem/1036/C
bug:
  hints:
    - In the samples, the borders have at most two digits. Try numbers with four digits and two equal ones at the start.
    - The first digits of the border already break the rule. Can any number that starts with them count?
  broken: if (i > 0 && !clear(last, shape[i])) continue
  fixed: if (i > 0 && !clear(last, shape[i])) break
  why: With `continue`, the walk goes on along a border that has already broken the rule. It then counts numbers that contain the two digits that are too close.
---
A lock company gives every door a number as its code. People mix up codes when neighbouring digits are too similar.

A code is **clear** when every two neighbouring digits differ by at least `d`. A code with one digit is always clear. Codes are ordinary numbers, so they never start with `0`. Count the clear codes from `a` to `b`.

## Input

One line with `a`, `b` and `d`.

## Output

Print how many numbers from `a` to `b` are clear, with both ends included.

## Limits

- `1 ≤ a ≤ b ≤ 1,000,000,000,000,000`
- `0 ≤ d ≤ 9`
