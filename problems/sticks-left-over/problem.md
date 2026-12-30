---
title: Sticks left over
level: medium
topic: fast-powers
added: 2026-12-30T02:20:00+06:00
summary: A figure of sticks grows faster in each round. How many sticks are left over when all of them go into boxes?
time: 1
memory: 256
samples: 2
notes:
  - The rounds use 1, 3, 9 and 27 sticks. These are 40 in total, and 40 = 5 × 7 + 5.
  - Each round uses one stick, so there are 10. They fill two boxes of 5, and nothing is left.
hints:
  - Round after round, the number of new sticks is multiplied by a. So the total is 1 + a + a² + and so on. Is there a way to get it without all rounds?
  - There is a famous formula with a division by a - 1. Why does it not work with remainders? Try to double the number of rounds without dividing.
  - The second half of 2k rounds is the first half times a to the power of k. So the total for 2k rounds is the total for k rounds, times 1 plus this power. And one more round means "times a, plus 1".
quiz:
  options: [heaps, geometry, union-find]
  tell: >-
    The same simple step is repeated a quintillion times. So you need a way to double the number of steps at once.
thinking:
  limits: >-
    There can be 10 to the power of 18 rounds. Even a billion rounds each second would take 30 years.
  slow: >-
    Go through the rounds, and add up the new sticks. Keep only remainders.
  pattern: >-
    The step from one round to the next is always the same. So the total for twice as many rounds can be made from the total for half of them.
  build: >-
    Go through the binary digits of n from the left. Keep the total for k rounds and the number a to the power of k, both as remainders by m. For each digit, first double k. Multiply the total by 1 plus the power, and square the power. If the digit is 1, add one more round. Multiply the total by a and add 1, and multiply the power by a.
  corners: >-
    If a is 1, the famous formula would divide by zero, but doubling works. If m is 1, nothing can be left over. The number n can have 19 digits, so it does not fit into a normal number in TypeScript. The products get as large as 10 to the power of 18.
complexity:
  time: O(log n)
  space: O(1)
  why: The number n has at most 60 binary digits, and each one needs a few multiplications.
method:
  name: Double the sum
  spot:
    - A sum in which each part is a fixed multiple of the one before
    - The number of parts is huge
    - Only a remainder is needed, and you cannot divide
  steps:
    - Keep the sum of the first k parts and the k-th power.
    - From k to 2k, multiply the sum by 1 plus the power.
    - From k to k + 1, multiply the sum by a and add 1.
    - Follow the binary digits of n.
  why: >-
    The parts k + 1 to 2k are the parts 1 to k, each multiplied by a to the power of k. So both halves together are the first half times 1 plus this power. For one more part, multiply everything by a. This moves each part to the next place, and the first place gets a new 1. Both steps use only sums and products, so they are also right for remainders. And with doubling and adding one, you can reach every number n by its binary digits.
ways:
  - name: Round by round
    time: O(n)
    note: Good for checking.
  - name: Double the sum
    time: O(log n)
    note: Two numbers and no division.
  - name: A table of two rows
    time: O(log n)
    note: Write the step "times a, plus 1" as a small table, and use fast powers for it.
  - name: The formula with a larger remainder
    time: O(log n)
    note: Compute the power as a remainder by (a - 1) × m. Then you can divide by a - 1 exactly. You need very large numbers for this.
tips:
  - You can combine two steps of the form "times x, plus y" into one step of the same form. This is the reason why doubling works.
  - Test with a = 1. The total is simply n.
  - An inverse for a - 1 only exists if a - 1 and m have no common divisor. This is why the famous formula fails so often.
twists:
  - change: Each round adds b more sticks on top.
    then: The step is then "times a, plus something". Take a table with one more row for the number of the round.
  - change: The figure starts with c sticks.
    then: Multiply the whole total by c at the end.
  - change: You want a sum of powers of a table, not of a number.
    then: The same doubling works for tables. This counts all walks with up to n steps in a network.
practice:
  name: Geometric Progression
  url: https://atcoder.jp/contests/abc293/tasks/abc293_e
bug:
  hints:
    - In the samples, the number of rounds is small.
    - A normal number in TypeScript is only exact up to about 16 digits. How many digits can n have?
  broken: 'for (const digit of Number(n).toString(2)) {'
  fixed: 'for (const digit of BigInt(n).toString(2)) {'
  why: Above 9,007,199,254,740,992, a normal number cannot hold each whole number. The broken line rounds n, and then some of its last binary digits are wrong.
---
An artist builds a figure from wooden sticks, in `n` rounds. In the first round, there is only one stick. In each round after that, every stick from the round before gets `a` new sticks at its end.

After the show, the artist takes the figure apart and packs all sticks into boxes. Each box holds exactly `m` sticks, and only full boxes are closed.

How many sticks are left over in the end?

## Input

One line with `a`, `n` and `m`.

## Output

Print the number of sticks that do not fill a box.

## Limits

- `1 ≤ a, m ≤ 1,000,000,000`
- `1 ≤ n ≤ 1,000,000,000,000,000,000`
