---
title: Ribbon pieces
level: hard
topic: number-theory
added: 2026-12-29T14:17:00+06:00
summary: Two ribbons are cut into equal pieces that are as long as possible. How many pairs give pieces of exactly one length?
time: 2
memory: 256
samples: 2
notes:
  - The pairs are 4 and 6, and 6 and 10, and 4 and 10. In all of them, the longest equal pieces have 2 metres.
  - The pairs are 9 and 15, 9 and 6, and 15 and 6.
hints:
  - The longest common piece of two ribbons is their greatest common divisor. For which ribbons can it be g at all?
  - It is easy to count the pairs in which both lengths can be divided by g. But some of these pairs have a larger common divisor. Which ones can that be?
  - The larger ones are 2g, 3g, 4g and so on. So go from large to small. For each size, take all pairs that can be divided by it, and subtract the exact numbers that you already have for its multiples.
quiz:
  options: [heaps, trees, two-pointers]
  tell: >-
    Equal pieces that are as long as possible mean the greatest common divisor, and the question is about multiples.
thinking:
  limits: >-
    100,000 ribbons make about 5 billion pairs. But the lengths are at most 200,000, so you can work with lengths in place of ribbons.
  slow: >-
    Compute the greatest common divisor for each pair. This takes a few hundred billion steps.
  pattern: >-
    "Exactly this divisor" is hard to count, but "at least a multiple of it" is easy. The exact number follows when you subtract the cases with a larger divisor. And the steps d, 2d, 3d up to the largest length are few, all together about 2.5 million.
  build: >-
    Count how many ribbons have each length. Go through the sizes from the largest one that is a multiple of g down to g itself. For a size d, add up the ribbons with the lengths d, 2d, 3d and so on. If there are c of them, they make c × (c - 1) / 2 pairs. Subtract the exact numbers for 2d, 3d and so on. The result is the exact number for d.
  corners: >-
    Subtract the exact numbers, and not all pairs of the multiples, because otherwise a pair with the divisor 4g is taken away twice. Ribbons with the same length make a pair too, and their divisor is the length itself. If g is larger than all lengths, the answer is 0. The number of pairs needs 64 bits.
complexity:
  time: O(n + m log m)
  space: O(m)
  why: Here m is the largest length. The sums m / 1 + m / 2 + m / 3 and so on are about m log m.
method:
  name: Count multiples from large to small
  spot:
    - Pairs or groups with a certain greatest common divisor
    - Many numbers, but none of them is very large
    - Exactly is hard, but divisible by is easy
  steps:
    - Count how often each value appears.
    - For each divisor, count the values that are its multiples.
    - Work out how many groups they make.
    - Go from large to small, and subtract the exact results of all larger multiples.
  why: >-
    If both lengths can be divided by d, their greatest common divisor is a multiple of d. So all pairs for d fall into groups with the exact divisor d, 2d, 3d and so on, and each pair is in exactly one group. The groups for 2d, 3d and so on are already known, because the loop goes downwards. What is left after the subtraction is the group for d.
ways:
  - name: Look at each pair
    time: O(n² log m)
    note: Good for checking, up to a few thousand ribbons.
  - name: Count multiples from large to small
    time: O(n + m log m)
    note: Gives the exact numbers for all divisors at once.
  - name: Signs for each divisor (Möbius function)
    time: O(n + m log m)
    note: Adds or subtracts all pairs of a multiple with a fixed sign. Shorter once the signs are known.
tips:
  - Loops over all multiples of all numbers look slow, but they are not. For 200,000, they take about 2.5 million steps.
  - Count pairs with c × (c - 1) / 2, and not with c × c. Otherwise each ribbon makes a pair with itself.
  - To check the program, add up the exact numbers for all divisors. The sum must be the number of all pairs.
twists:
  - change: Three ribbons are cut in place of two.
    then: Only the number of groups changes. Use c × (c - 1) × (c - 2) / 6.
  - change: How many pairs can only be cut into pieces of one metre?
    then: This is the same question with g = 1.
  - change: What is the largest common piece that any pair can have?
    then: Go down from the largest length, and stop at the first size with at least two multiples.
practice:
  name: Counting Coprime Pairs
  url: https://cses.fi/problemset/task/2417
bug:
  hints:
    - In the samples, no pair has a common divisor of four times g or more.
    - A pair has the common divisor 4g. In how many lines is it counted, and how often is it taken away?
  broken: 'pairs -= together[multiple]'
  fixed: 'pairs -= exact[multiple]'
  why: The broken line takes away all pairs for each multiple. A pair with the divisor 4g is then subtracted for 2g and again for 4g.
---
A tailor has `n` ribbons. Two of them are chosen and cut into pieces. All pieces of both ribbons must have the same length, in whole metres, and nothing may be left over. The tailor always makes the pieces as long as possible.

For a dress, the pieces must have exactly `g` metres. How many pairs of ribbons give such pieces? Two ribbons with the same length are still different ribbons.

## Input

The first line has `n` and `g`. The second line has the lengths of the `n` ribbons.

## Output

Print the number of pairs.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ g ≤ 200,000`
- each ribbon has a length from `1` to `200,000`
