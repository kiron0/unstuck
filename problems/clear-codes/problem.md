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
method:
  name: Build numbers digit by digit
  spot:
    - You count numbers up to a huge border
    - The rule speaks about digits, not about size
    - The past fits into a small fact, such as the last digit
  steps:
    - Turn "from `a` to `b`" into "below `b + 1`" minus "below `a`".
    - Make a table with the number of endings for each state and length.
    - Count all shorter numbers. Their first digit is not `0`.
    - Walk along the border. At each place, try every smaller digit and add the endings from the table. Then put the digit of the border and go on, as long as it keeps the rule.
  why: >-
    Every number below the border with the same length differs from it at some first place, and has a smaller digit there. The walk counts it at that place and nowhere else. After it, nothing is restricted any more, so the table gives the exact count.
ways:
  - name: Check every number
    time: O(b)
    note: Up to about ten million numbers.
  - name: A search that remembers its states
    time: O(digits × states × 10)
    note: Easy to change when the rule changes.
  - name: A table and a walk along the border
    time: O(digits × 10 × 10)
    note: The same idea without recursion.
tips:
  - Write the slow check as a small function first. Compare both for all ranges up to 2,000.
  - 'List what the future needs to know: the last digit, whether the number has started, and whether you are still on the border. Nothing else belongs into the state.'
  - '`10^15` still fits exactly into a JavaScript number. Beyond `9 × 10^15`, work with the digits as text.'
twists:
  - change: The digit sum must be a multiple of `m`
    then: Take the remainder of the sum into the state.
  - change: At most three digits other than `0`
    then: Take the number of such digits into the state. There are very few of them.
  - change: Find the `x`-th clear number
    then: Go digit by digit and skip whole groups with the same table.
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
