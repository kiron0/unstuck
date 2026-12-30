---
title: Firefly night
level: medium
topic: number-theory
added: 2026-12-30T02:20:00+06:00
summary: Firefly number i flashes every i seconds. How many flashes do you see in one night?
time: 1
memory: 256
samples: 2
notes:
  - Firefly 2 flashes 5 times, firefly 3 flashes 3 times, and the fireflies 4 and 5 flash 2 times each.
  - All fireflies from 6 to 9 are too slow for 5 seconds.
hints:
  - How often does firefly i flash in n seconds? Write down these numbers for n = 20 and all fireflies.
  - The numbers get smaller and smaller, and many neighbours are equal. How many different values can there be at most?
  - Handle all fireflies with the same number of flashes in one step. If firefly i flashes q times, which is the last firefly that also flashes q times?
quiz:
  options: [backtracking, tries, graphs]
  tell: >-
    A sum has a trillion parts, and each one is a rounded quotient. Such quotients take only a few different values.
thinking:
  limits: >-
    There can be a trillion fireflies. You cannot even look at each of them once.
  slow: >-
    For each firefly, divide n by its number, round down, and add this up.
  pattern: >-
    A rounded quotient is large only for small numbers. For i up to the root of n, there are at most a million values. For all larger i, the quotient itself is at most a million. So there are at most two million different values.
  build: >-
    Start with the first firefly L. It flashes q times, where q is n divided by L, rounded down. The last firefly with the same number is n divided by q, rounded down. Take the whole group in one step, and add q times its size. Go on with the firefly after the group.
  corners: >-
    A group can reach beyond R, so stop it there. Fireflies with a number above n never flash, and for them q is 0, so stop before you divide by it. The answer has up to 14 digits.
complexity:
  time: O(√n)
  space: O(1)
  why: Each step handles one value of the quotient, and there are at most about 2 × √n different ones.
method:
  name: Groups with the same quotient
  spot:
    - A sum over n divided by i, rounded down
    - The number of parts is far too large
    - Neighbouring parts are often equal
  steps:
    - Compute the quotient q for the first number.
    - The last number with this quotient is n divided by q, rounded down.
    - Add q times the size of the group.
    - Go on behind the group.
  why: >-
    A firefly i flashes at least q times if i × q is at most n. So the largest i for which this holds is n divided by q, rounded down. The first firefly of the group flashes exactly q times, and later ones never flash more often. So from the first one to this last one, all flash exactly q times, and the next one flashes less often. For the number of groups, look at the small and the large fireflies separately. Up to the root of n, there are only so many fireflies, and behind it, only so many possible values.
ways:
  - name: Each firefly alone
    time: O(R - L)
    note: Good for checking.
  - name: Groups with the same quotient
    time: O(√n)
    note: A few lines, and works for any range.
  - name: Count by both sides
    time: O(√n)
    note: Count pairs of firefly and flash. Up to the root of n, count by fireflies, and for the rest, count by flashes.
tips:
  - The sum for all i from 1 to n is also the number of divisors of all numbers from 1 to n. Second t is lit by all fireflies that divide t.
  - If you need the sum of n mod i, write it as n - i × q, and use the same groups.
  - Rounded division must be exact. In languages without whole numbers, check that n stays below 2 to the power of 53.
twists:
  - change: Count the seconds of darkness.
    then: If firefly 1 is awake, there are none. For a few fireflies, count with common multiples, adding and subtracting.
  - change: Add up the numbers of all fireflies that flash, once for each flash.
    then: For each group, multiply q by the sum of its numbers, which is a simple formula.
  - change: There are two nights with n and m seconds, and you multiply both counts for each firefly.
    then: Then a group ends where the first of the two quotients changes.
practice:
  name: Fraction Floor Sum
  url: https://atcoder.jp/contests/abc230/tasks/abc230_e
bug:
  hints:
    - In the samples, the last group ends exactly at firefly R, or nobody flashes.
    - The fireflies 11 to 20 flash once in 20 seconds. What if only the ones up to 15 are awake?
  broken: 'const last = Math.floor(n / flashes)'
  fixed: 'const last = Math.min(R, Math.floor(n / flashes))'
  why: The last group can have fireflies behind R. The broken line counts them as well, although they are asleep.
---
In a warm night, fireflies sit in a long hedge. Firefly number `i` flashes every `i` seconds, so it flashes at second `i`, at second `2 × i`, at second `3 × i` and so on.

Tonight, only the fireflies with the numbers from `L` to `R` are awake. You watch the hedge from second `1` to second `n`, both included.

How many flashes do you see in total? If several fireflies flash at the same moment, count each of them.

## Input

One line with `n`, `L` and `R`.

## Output

Print the number of flashes.

## Limits

- `1 ≤ n ≤ 1,000,000,000,000`
- `1 ≤ L ≤ R ≤ 1,000,000,000,000`
