---
title: Wreaths for the door
level: hard
topic: number-theory
added: 2026-12-30T05:20:00+06:00
summary: You tie n flowers in k colours to a ring. How many wreaths are really different if you may turn them?
time: 2
memory: 256
samples: 2
notes:
  - All red, all white, one white flower, and one red flower. If there is only one white flower, it does not matter where it is, because you can turn the wreath.
  - There are 81 ways to choose the colours of four flowers in a row. As wreaths, only 24 are left.
hints:
  - Count all rows of n flowers first. How many of these rows can belong to the same wreath? Is it always the same number?
  - It is not. A wreath of one colour belongs to one row only, but most others belong to n rows. So take each turn by itself, and count the rows that look the same after it.
  - Turn the ring by t places. Then the flowers fall into circles, and all flowers of one circle need the same colour. There are gcd(t, n) circles. Add up k to this power for all t, and divide by n.
quiz:
  options: [prefix-sums, stacks, matching]
  tell: >-
    You count things that are the same after a turn. How a ring falls into equal parts depends on the divisors of its size.
thinking:
  limits: >-
    There are up to 1,000,000 flowers and as many colours. The number of rows has millions of digits, so nothing can be listed.
  slow: >-
    Go through all rows. For each one, turn it in all ways, keep the smallest one, and count the different results.
  pattern: >-
    To count things up to turning, look at the turns and not at the things. The average number of rows that a turn does not change is the answer.
  build: >-
    Make a table with the powers of k. For each turn t from 1 to n, add the power for gcd(t, n) to a sum. At the end, divide by n. With remainders, this means that you multiply by the inverse of n, which is n to the power of the prime minus 2.
  corners: >-
    The turn by n places changes nothing, and it counts too. With one colour, there is only one wreath. You cannot divide a remainder by n in the normal way. The inverse exists, because n is smaller than the prime.
complexity:
  time: O(n log n)
  space: O(n)
  why: There are n turns, and each one needs a greatest common divisor, which takes a few steps. If you group the turns by their divisor, it gets even faster.
method:
  name: Average over the turns
  spot:
    - Count patterns on a ring or on a die
    - Two patterns are equal if a turn makes one from the other
    - Dividing by the number of turns is almost right, but not quite
  steps:
    - List all turns, with the one that changes nothing.
    - Count for each turn the patterns that stay the same.
    - Add these numbers up.
    - Divide by the number of turns.
  why: >-
    Take one wreath that belongs to exactly r different rows. If you turn one of its rows in all n ways, you see each of the r rows equally often, so n / r times. So for each of the r rows, there are n / r turns that do not change it. Together, this wreath adds r times n / r to the sum, which is n. So each wreath adds exactly n, no matter how regular it is. The sum divided by n is the number of wreaths.
ways:
  - name: Turn every row
    time: O(k^n × n²)
    note: Good for checking with very small numbers.
  - name: One turn after the other
    time: O(n log n)
    note: Short, and fast enough for a million flowers.
  - name: Group by divisors
    time: O(√n × log n)
    note: For each divisor d of n, there are phi(n / d) turns with this gcd. This works for n up to a billion and more.
tips:
  - Check your formula with n = 4 and k = 2. There are 6 wreaths, and you can draw them all.
  - If the sum is not divisible by n in a small exact test, you have forgotten a turn or counted one twice.
  - Powers in a table are faster than a new power for each turn.
twists:
  - change: You may also turn the wreath over, like a necklace.
    then: Add the n mirror images to the turns, and divide by 2n. How many rows stay the same depends on whether n is even.
  - change: You paint the six sides of a cube.
    then: A cube has 24 turns. Sort them by how many circles of sides they make.
  - change: Each colour must be used a fixed number of times.
    then: For each turn, count how many ways there are to give the circles these colours. This uses binomials.
practice:
  name: Counting Necklaces
  url: https://cses.fi/problemset/task/2209
bug:
  hints:
    - In the samples, all numbers are small, and the sum is never larger than the prime.
    - The sum is a remainder. Is this remainder still divisible by n?
  broken: 'return Math.floor(total / n)'
  fixed: 'return times(total, power(n, PRIME - 2))'
  why: The full sum is divisible by n, but its remainder modulo the prime usually is not. So you have to multiply by the inverse of n and not divide.
---
For the winter fair, you make wreaths. You take a ring of wire and tie `n` flowers to it, all with the same distance. Each flower has one of `k` colours. You have enough flowers of each colour, and you do not have to use all colours.

A wreath hangs on a door, and everybody can turn it there. So if one wreath looks like another one after turning, both are the same for you. But it always hangs with the wire to the door, so you cannot turn it over.

How many different wreaths can you make?

## Input

The first line has `n` and `k`.

## Output

Print the number of different wreaths modulo `1,000,000,007`.

## Limits

- `1 ≤ n, k ≤ 1,000,000`
