---
title: Still inside
level: easy
topic: bits
added: 2026-12-29T04:18:00+06:00
summary: Every badge is scanned on the way in and on the way out. Find the two people who are still in the building.
time: 1
memory: 256
samples: 2
notes:
  - The badges 7 and 3 were scanned twice. Only 4 and 9 were scanned once.
  - Two people came in, and nobody has left.
hints:
  - Suppose only one person is still inside. Is there a way to combine all scans so that the pairs disappear by themselves?
  - With "exclusive or", a number and itself give zero, and the order does not matter. With two people inside, you get a mix of both badges. What does a `1` in this mix tell you?
  - It is a place where the two badges differ. Split all scans by this binary digit. Each group has one of the two people, and complete pairs.
quiz:
  options: [prefix-sums, binary-search, greedy]
  tell: >-
    Everything comes in pairs except a few items. Exclusive or lets pairs vanish, without storing what you have seen.
thinking:
  limits: >-
    200,000 scans. Sorting or a set would also be fast enough here. But there is a way with one or two passes and no extra memory, and it works for any number of scans.
  slow: >-
    For each scan, look through all the others for the same badge. That reads the whole list for each person.
  pattern: >-
    Combine all scans with exclusive or. Every pair gives zero, so only the two single badges are left, mixed into one number. It is not zero, because the badges are different. A digit that is `1` in the mix is `1` in one badge and `0` in the other.
  build: >-
    Compute the mix. Take its lowest `1`, which is `mix & -mix`. Then go through the scans again, and combine only those that have this digit. Both scans of a badge land in the same group, so pairs vanish again and one single badge is left. The other one is the mix combined with the first.
  corners: >-
    The badges can agree in many digits, so do not use a fixed one, like the lowest digit. Print the smaller number first. The list may have only two scans.
complexity:
  time: O(n)
  space: O(1)
  why: Two passes over the scans with two numbers. Only the input takes memory.
method:
  name: Let the pairs vanish
  spot:
    - Everything appears twice, except one or two things
    - You want to use very little memory
    - The order of the items does not matter
  steps:
    - Combine everything with exclusive or.
    - If one thing is single, this is the answer.
    - If two are single, take a digit in which they differ.
    - Combine only the items with this digit, and get the other one from the mix.
  why: >-
    In exclusive or, each binary digit counts whether the number of ones is odd. A pair adds two ones or none, so it never changes that. In the second pass, the digit puts the two single badges into different groups, because they differ there. The two scans of any other badge are equal, so they always stay together.
ways:
  - name: Search for each badge
    time: O(n²)
    note: Fine up to about 20,000 scans.
  - name: Sort, and compare neighbours
    time: O(n log n)
    note: Easy, and also works if things appear more often.
  - name: A set
    time: O(n)
    note: Add a badge when it is new, remove it when it is there. Two are left.
  - name: Exclusive or
    time: O(n)
    note: No extra memory at all.
tips:
  - The lowest one of a number is `x & -x`. You will need it again for Fenwick trees and for sets as bits.
  - The mix of two numbers together with one of them gives the other.
  - In TypeScript, bit operations work with 32 bits. For larger numbers, use BigInt or a set.
twists:
  - change: Everything appears three times, and one thing once
    then: Count the ones in each digit, and take the remainder by three.
  - change: The numbers from `1` to `n` are given, but two are missing
    then: Combine the list with all numbers from 1 to n. The missing ones are now the only single ones.
  - change: Three people are still inside
    then: One digit may put all three into the same group. A set is simpler here.
practice:
  name: Single Number III
  url: https://leetcode.com/problems/single-number-iii/
bug:
  hints:
    - In both samples, one badge is even and the other one is odd.
    - What happens if both badges that are left are even?
  broken: 'const digit = 1'
  fixed: 'const digit = mix & -mix'
  why: The broken line always uses the lowest digit. If both single badges have the same lowest digit, they land in the same group, and the result is zero or a mix.
---
An office building has a scanner at the door. Everybody who enters scans their badge, and everybody who leaves scans it again. Nobody enters twice on the same day.

In the evening, the list of all scans is printed. Exactly two people are still inside, so their badges were scanned only once. Find their badge numbers.

## Input

The first line has `n`. The second line has the badge number of each scan, in the order of the day.

## Output

Print the two badge numbers, the smaller one first.

## Limits

- `2 ≤ n ≤ 200,000`
- Every badge number is between `1` and `1,000,000,000`
- Exactly two badges were scanned once, and all others twice
