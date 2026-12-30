---
title: Lamps that never went out
level: easy
topic: bits
added: 2026-12-30T16:30:00+06:00
summary: A tower counts ships with lamps worth 1, 2, 4 and so on. Find the lamps that stayed on from one number to another.
time: 1
memory: 256
samples: 2
notes:
  - From 12 to 13, the lamps 8 and 4 stay on, and 8 + 4 = 12. From 5 to 6, the lamp 4 stays on, but 1 goes out and 2 goes on. In the last question, the number is always 10, so its lamps 8 and 2 stay on.
  - When 7 becomes 8, all three small lamps go out at once. The number 0 has no lamps on.
hints:
  - Write the numbers from 12 to 16 as lamps below each other. When exactly does a lamp go out while you count up?
  - A lamp goes out only when a larger lamp goes on or changes. So look at the first number and the last number from the largest lamp down. What do they share before the first difference?
  - Only the shared beginning stays on. Take the last number and switch off its smallest lamp again and again, until it is not larger than the first number.
quiz:
  options: [prefix-sums, greedy, number-theory]
  tell: >-
    Numbers are shown as sums of 1, 2, 4 and so on, and the question is about each part of that sum. This is the binary form of a number.
thinking:
  limits: >-
    There can be 100,000 questions, and each one can cover a billion numbers. So you must not walk through the numbers. Only the two ends can be used.
  slow: >-
    Start with all lamps of the first number. For each later number, keep only the lamps that it has too. One long question needs a billion steps.
  pattern: >-
    Counting up works like a clock. A lamp changes only after all smaller lamps have been through all their states. So if any lamp differs between the two ends, all smaller lamps have been off at some moment in between.
  build: >-
    Compare the two numbers from the largest lamp down. Keep what they share, and stop at the first difference. A short way to do this is to switch off the smallest lamp of the last number while it is still larger than the first one. What is left is the shared beginning.
  corners: >-
    If both numbers are equal, all lamps of the number count. If they have a different largest lamp, the answer is 0. The first number can be 0.
complexity:
  time: O(q log b)
  space: O(q)
  why: Each number up to a billion has at most 30 lamps, so there are at most 30 steps for a question.
method:
  name: Shared beginning in binary
  spot:
    - A rule about all numbers from a to b
    - Each binary digit can be looked at alone
    - The ranges are far too long to walk through
  steps:
    - Write both ends in binary.
    - Find the first digit from the left where they differ.
    - Keep the digits before it and set all others to 0.
  why: >-
    Take the largest lamp where the two ends differ. It must be off in the first number and on in the last one, because the last one is larger. So somewhere in between, the count reaches the number with the shared beginning, this lamp on and all smaller lamps off. At this moment, all smaller lamps are out. The lamp itself was off at the start. So nothing below the shared beginning stays on. The shared beginning itself never changes, because all numbers in between lie between two numbers that both begin like this.
ways:
  - name: Combine all numbers with AND
    time: O(b - a)
    note: Fine for short ranges and good for testing.
  - name: Move both numbers to the right until they are equal
    time: O(log b)
    note: Count the moves and go back by the same number at the end.
  - name: Switch off the smallest lamp of the last number
    time: O(log b)
    note: The shortest code. It skips all digits that are 0.
tips:
  - "The step x & (x - 1) switches off the smallest 1 of x. It is useful in many tasks with bits."
  - Write ten numbers in binary below each other. Patterns in the columns are much easier to see than in the numbers.
  - In JavaScript, the bit signs only work with 32 bits. For numbers above two billion, use BigInt or division.
twists:
  - change: Find the lamps that were on at least once.
    then: Keep the shared beginning. The first differing lamp is on at the end, and all smaller ones are on just before it goes on. So all of them count.
  - change: Find the lamps that are on at an odd number of moments.
    then: Combine all numbers from 0 to x with XOR. The result depends only on x modulo 4, and two such results give the answer for a range.
  - change: Count for each lamp how many moments it was on.
    then: Each lamp repeats in blocks of twice its worth. Count whole blocks and the rest.
practice:
  name: Bitwise AND of Numbers Range
  url: https://leetcode.com/problems/bitwise-and-of-numbers-range/
bug:
  hints:
    - In the samples, one step is always enough.
    - Try 5 to 7. What is left after switching off one lamp of 7, and is it still larger than 5?
  broken: if (high > low) high &= high - 1
  fixed: while (high > low) high &= high - 1
  why: The broken line switches off only one lamp. From 5 to 7, it turns 7 into 6 and stops, but the lamp 2 is off in the number 5. The step must be repeated until the number is not larger than the first one.
---
The harbour of a small town has a tower that counts the ships of the year. It has a row of lamps that are worth 1, 2, 4, 8 and so on. The lamps that are on always add up to the number of ships so far. With 13 ships, the lamps 8, 4 and 1 are on.

Each time a ship comes in, the number grows by 1, and the lamps change.

You get `q` questions. In each one, the count goes from `a` to `b`. Which lamps were on all the time, from the number `a` up to the number `b`, without going out even once? Print the sum of what these lamps are worth.

## Input

The first line has `q`, the number of questions. Each of the next `q` lines has two numbers `a` and `b`.

## Output

For each question, print one line with the sum. If no lamp was on all the time, print `0`.

## Limits

- `1 ≤ q ≤ 100,000`
- `0 ≤ a ≤ b ≤ 1,000,000,000`
