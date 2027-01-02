---
title: Two sides for full packs
level: hard
topic: number-theory
added: 2027-01-02T09:18:00+06:00
summary: Choose two planks as the sides of a floor. In how many ways is the area a multiple of k?
time: 2
memory: 256
samples: 2
notes:
  - The planks 2 and 3 give the area 6, and the planks 3 and 4 give the area 12. The planks 2 and 4 give 8, and this is not enough for two packs and too much for one.
  - The only area is 15, and it is no multiple of 7.
hints:
  - For a fixed plank a, what must the other plank b have so that a × b is a multiple of k? Try a = 4 and k = 6.
  - Only the part that a has in common with k matters. What is this part, and what is left of k then?
  - Many planks have the same part in common with k. How many different parts can there be? Put planks with the same part into one group, and compare groups and not planks.
quiz:
  options: [hashing, prefix-sums, binary-search]
  tell: >-
    Whether a product is a multiple of k depends only on the common divisors of both numbers with k. There are only a few of those.
thinking:
  limits: >-
    There are up to 200,000 planks, so there are about 20,000,000,000 pairs. But a number up to 1,000,000,000 has at most 1,344 divisors, so there are at most that many groups.
  slow: >-
    Go through all pairs, multiply, and check the remainder.
  pattern: >-
    Two planks with the same greatest common divisor with k behave in the same way. So the planks fall into a few groups.
  build: >-
    For each plank, compute the greatest common divisor of its length and k. Count how often each value comes up. Then compare each value a with each value b. What a still needs is k divided by a. If b is a multiple of this, all pairs between the two groups are good. Add the product of both counts. Inside one group, count the pairs of different planks, which is c × (c - 1) / 2.
  corners: >-
    Each pair is counted only once, also between two groups. A plank is not paired with itself. The product of two lengths can be too large for exact numbers in some languages, so check with a division and not with the product. If k is 1, every pair is good.
complexity:
  time: O(n × log(k) + d²)
  space: O(d)
  why: Each greatest common divisor takes log(k) steps, and d is the number of divisors of k.
method:
  name: Groups by the common divisor with k
  spot:
    - A product has to be a multiple of a fixed number
    - There are far too many pairs
    - The fixed number has only a few divisors
  steps:
    - Replace each number by its common divisor with k.
    - Count equal values.
    - Compare the few values with each other.
    - Multiply the counts.
  why: >-
    Let g be the greatest common divisor of a and k. Then a is g times a number that has nothing in common with k / g. So a × b is a multiple of k exactly if b is a multiple of k / g. And k / g is a divisor of k. So b is a multiple of it exactly if the greatest common divisor of b and k is a multiple of it. This means that only the two greatest common divisors decide. All planks with the same value can be counted together. If two different groups fit, each plank of one fits with each plank of the other one. Inside one group that fits with itself, every two different planks are a good pair.
ways:
  - name: All pairs
    time: O(n²)
    note: Good for testing.
  - name: Count planks for each divisor
    time: O(n × d)
    note: While you go through the planks, keep for each divisor of k how many earlier planks are multiples of it. For each new plank, look up k / g.
  - name: Compare the groups
    time: O(n × log(k) + d²)
    note: At most about a million comparisons of groups.
tips:
  - For a × b to be a multiple of k, only the common divisors with k count.
  - A number up to 1,000,000,000 has at most 1,344 divisors. Comparing all pairs of divisors is fine.
  - Avoid large products. Ask if b is a multiple of k / g.
twists:
  - change: The sum of both lengths should be a multiple of k.
    then: Then the remainders count, and each remainder has exactly one partner.
  - change: Choose three planks, and the product of all three should be a multiple of k.
    then: First join two groups. The result is again a divisor of k, the common divisor of the product with k. Then join the third one.
  - change: The product should be exactly k.
    then: Count each length in a map, and look up k divided by the length.
practice:
  name: Count Array Pairs Divisible by K
  url: https://leetcode.com/problems/count-array-pairs-divisible-by-k/
bug:
  hints:
    - In the samples, no plank has a length that is a multiple of k.
    - Try the planks 2 and 6, and packs of 6. What does the plank 2 still need from the other one?
  broken: 'if (other !== need) continue'
  fixed: 'if (other % need !== 0) continue'
  why: The second plank may have more than what is needed. The broken line only accepts an exact match, so good pairs are lost.
---
You want to build a floor in the shape of a rectangle. It will be covered with square tiles that are 1 metre long and wide. The shop only sells full packs of `k` tiles, and no tile should be left over.

For the two sides of the floor, you choose two of your `n` planks. The length and the width of the floor are the lengths of these planks.

In how many ways can you choose two planks so that the number of tiles is a multiple of `k`? Two planks with the same length are still two different planks. The order of the two planks does not matter.

## Input

The first line has `n` and `k`. The second line has the `n` lengths in metres.

## Output

Print the number of ways.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ k ≤ 1,000,000,000`
- each length is from `1` to `1,000,000,000`
