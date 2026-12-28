---
title: Gift card
level: hard
topic: hashing
added: 2026-12-28T21:40:00+06:00
summary: Spend a gift card down to the last coin on exactly k different things. Count the ways to do it.
time: 2
memory: 256
samples: 2
notes:
  - The ways are 2 + 8 and 4 + 6. The 10 alone is only one thing.
  - 1 + 2 + 9 is the only way. If you buy the 6, no two others cost 6 together.
hints:
  - With 36 things there are 69 billion selections. How many are there with only 18 things?
  - Cut the list into two halves and write down every selection of each half. Now a full selection is one from the left and one from the right.
  - For a selection on the right, you know exactly what the left has to bring, both the money and the number of things. Count the left selections in a map, and look it up.
quiz:
  options: [bitmask-dp, two-pointers, backtracking]
  tell: >-
    The limit is too high for all selections, but fine for the root of that number. Solve two halves on their own, and let a lookup find the matching partner. This is called meet in the middle.
thinking:
  limits: >-
    36 things give `2^36` selections, about 69 billion. But `2^18` is only 262,144. A limit just below 40 often means that you should cut it in half.
  slow: >-
    Try every selection. The choices for the first 18 things are repeated for each choice of the last 18, although their sums never change.
  pattern: >-
    Two halves do not disturb each other. Their sums and counts are simply added. So you need pairs with a fixed total, one from each side. Finding a partner for a known value is the most common use of a map.
  build: >-
    List all selections of the left half and count how often each pair of sum and size appears. For each selection of the right half, the missing sum is `x - sum` and the missing size is `k - size`. Add the count of that pair to the answer.
  corners: >-
    Different selections can have the same sum and size, and all of them count. The empty selection of a half is allowed. Sum and size must both match, so put them into one key that keeps them apart.
complexity:
  time: O(2^(n/2))
  space: O(2^(n/2))
  why: Each half has 2^18 selections, and each needs one step in the map.
method:
  name: Meet in the middle
  spot:
    - The limit is between 30 and 45
    - Every selection counts, so nothing can be skipped
    - The parts of a selection are simply added up
  steps:
    - Cut the items into two halves.
    - Write down all selections of each half, with everything you need to know about them.
    - Put the selections of one half into a map, with their number.
    - For each selection of the other half, work out the missing partner and look it up.
  why: >-
    Every selection is one part from the left and one part from the right, in exactly one way. Each pair of parts is counted when the loop reaches its right part. Nothing is missed, and nothing is counted twice.
ways:
  - name: Try every selection
    time: O(2ⁿ)
    note: Up to about 25 things.
  - name: A table over money and number of things
    time: O(n × k × x)
    note: Good when the prices are small.
  - name: Two halves and a map
    time: O(2^(n/2))
    note: For 36 things, about 500,000 selections in total.
tips:
  - See `n ≤ 40` as a message. A full search is out, half of it is easy.
  - Pack several numbers into one key with a factor that is larger than the second number can get.
  - Try to make the map smaller. Selections that already cost more than `x` never need to go in.
twists:
  - change: The most you can spend without going over `x`
    then: Sort one half, and search for the largest partner that still fits.
  - change: You buy at least `k` things
    then: For each sum, keep counts for all sizes and add up those that are large enough.
  - change: Exactly four numbers with the sum `x`
    then: The same idea. Put the sums of all pairs into the map.
practice:
  name: Meet in the Middle
  url: https://cses.fi/problemset/task/1628
bug:
  hints:
    - In the first half of each sample, every pair of sum and size appears once. Try things with equal prices.
    - Two selections of the left half cost the same. How many ways does that make?
  broken: left.set(key, 1)
  fixed: left.set(key, (left.get(key) ?? 0) + 1)
  why: The broken line only remembers that a pair of sum and size is possible. It forgets how many selections lead to it, so all but one of them are lost.
---
You have a gift card with `x` coins on it. The shop has `n` things, and each of them is there once. The card is only valid if you spend it completely, and you must buy exactly `k` things.

Count the ways to choose the things. Two ways are different when they contain different things, even if the prices are the same.

## Input

The first line has `n`, `k` and `x`. The second line has the prices.

## Output

Print the number of ways.

## Limits

- `1 ≤ k ≤ n ≤ 36`
- `1 ≤ x ≤ 1,000,000,000`
- Every price is between `1` and `1,000,000,000`
