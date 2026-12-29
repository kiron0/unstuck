---
title: Noisy clocks
level: medium
topic: number-theory
added: 2026-12-29T03:19:00+06:00
summary: Many clocks ring again and again, each in its own rhythm. Count the minutes in which at least one of them rings.
time: 2
memory: 256
samples: 2
notes:
  - The minutes 2, 3, 4, 6, 8, 9 and 10 are noisy. In minute 6 both clocks ring, and it counts once.
  - The clock rings 14 times, for the last time in minute 98.
hints:
  - One clock is easy. How many minutes are noisy with two clocks? Be careful with the minutes in which both ring.
  - Two clocks ring together at the multiples of their least common multiple. Subtract these. What goes wrong with three clocks?
  - Add the counts for single clocks, subtract those for pairs, add those for groups of three, and so on. Go through the groups one clock at a time, and stop when a group never rings together before minute `n`.
quiz:
  options: [heaps, dynamic-programming, binary-search]
  tell: >-
    There are few clocks but a huge number of minutes. Each group of clocks can be counted with one division, so count groups and correct what was counted too often.
thinking:
  limits: >-
    Up to 10^15 minutes, so you cannot look at them one by one. But there are at most 20 clocks, and 20 clocks have about a million groups. That is a number you can afford.
  slow: >-
    Go through all minutes and ask whether some clock rings. Even with a billion minutes per second, this takes more than eleven days.
  pattern: >-
    The minutes in which a whole group rings are the multiples of one number, the least common multiple of the group. So their count is a single division. Adding up single clocks counts shared minutes too often. Subtracting pairs corrects this, but too much, and so on. The signs change with the size of the group.
  build: >-
    Write a function that has a group with its common multiple and a sign. For each later clock, make the larger group, compute the new common multiple, add the count with the sign, and call the function again with the opposite sign. If the multiple is larger than `n`, neither this group nor a larger one rings together in time, so skip it.
  corners: >-
    The common multiple is not always the product. Clocks with 4 and 6 minutes meet every 12 minutes. The multiple can grow far beyond 64 bits, so compare before you multiply. If two clocks have the same rhythm, or one is a multiple of another, the formula still works.
complexity:
  time: O(2^k × log a)
  space: O(k)
  why: a is the longest rhythm. There are at most 2^k groups, and each one needs one greatest common divisor. Large multiples cut off most groups early.
method:
  name: Add, subtract, add again
  spot:
    - You count things that have at least one of several properties
    - It is easy to count the things that have all properties of a group
    - There are at most about 20 properties
  steps:
    - For each group of properties, count the things that have all of them.
    - Add groups with an odd number of properties, and subtract the others.
    - Build the groups step by step, so that you can stop when a count reaches zero.
  why: >-
    Take a minute in which exactly `m` clocks ring. It is counted once for each group out of these `m` clocks, with plus for odd groups and minus for even ones. Among all groups of `m` things, there are as many odd ones as even ones, if you count the empty group as even. The empty group is not in our sum, so the odd ones win by exactly one. Every noisy minute counts once, and quiet minutes never appear.
ways:
  - name: Check every minute
    time: O(n × k)
    note: Up to about 10 million minutes.
  - name: Mark the multiples
    time: O(n + marks)
    note: Like a sieve. Needs memory for all minutes.
  - name: All groups with a loop over bits
    time: O(2^k × k × log a)
    note: Simple, but each group starts from nothing.
  - name: Groups step by step
    time: O(2^k × log a)
    note: Each group adds one clock to a smaller one, and whole branches fall away.
tips:
  - Divide first, then multiply. The least common multiple is `a / gcd(a, b) * b`.
  - To check for a value that is too large, compare with a division. `x > n / y` never overflows.
  - For quiet minutes, subtract the result from `n`. Often the opposite is easier to count.
twists:
  - change: Count the minutes in which exactly one clock rings
    then: Use the same groups, but multiply each count by the size of its group.
  - change: Count the minutes from `l` to `r`
    then: Solve it for `r` and for `l - 1`, and subtract.
  - change: Which minute is the `x`-th noisy one?
    then: The count only grows with the minutes, so use binary search on the minute.
practice:
  name: Prime Multiples
  url: https://cses.fi/problemset/task/2185
bug:
  hints:
    - In the samples, the clocks have no common divisor. Try clocks with 4 and 6 minutes.
    - After how many minutes do these two ring together for the first time?
  broken: 'const step = clocks[i]'
  fixed: 'const step = clocks[i] / gcd(every, clocks[i])'
  why: Without the greatest common divisor, the code uses the product of the rhythms. Then it misses many shared minutes, and counts them more than once.
---
`k` clocks stand in a shop. A clock with the rhythm `a` rings in the minutes `a`, `2a`, `3a` and so on. All clocks are started at the same time.

A minute is noisy if at least one clock rings in it. Count the noisy minutes from minute `1` to minute `n`.

## Input

The first line has `n` and `k`. The second line has the rhythms of the clocks.

## Output

Print the number of noisy minutes.

## Limits

- `1 ≤ n ≤ 1,000,000,000,000,000`
- `1 ≤ k ≤ 20`
- Every rhythm is between `1` and `1,000,000,000`
