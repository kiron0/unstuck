---
title: Rising trios
level: hard
topic: fenwick-trees
added: 2026-12-28T15:00:00+06:00
summary: Count the ways to pick three runners from a line so that each one is faster than the one before.
time: 2
memory: 256
samples: 2
notes:
  - The trios are 1, 2, 4 and 1, 2, 3.
  - The line only falls, so nobody is faster than the runner before.
hints:
  - Three positions are hard to track at once. Fix the middle runner. What do you need to know about the left side?
  - Count rising pairs first. The number of pairs that end at a runner is the number of slower runners before. A trio is a pair with one more runner.
  - You need the sum over all slower runners, while runners keep arriving. Sort the speeds to get ranks, and use a Fenwick tree for sums over ranks.
quiz:
  options: [stacks, dynamic-programming, prefix-sums]
  tell: >-
    For each runner, you add up something over all earlier runners with a smaller value. Sums over a changing list, by value, are the job of a Fenwick tree.
thinking:
  limits: >-
    200,000 runners make more than a thousand trillion trios. You have to count them in bulk, with about `log n` work for each runner.
  slow: >-
    Three loops count every trio. A better try goes through each runner and scans everyone before. That is only two loops, and it shows what the scan really asks: a sum over all smaller values so far.
  pattern: >-
    Build long chains from short ones. The trios that end at a runner are the pairs that end at any slower runner before. The pairs come from single runners in the same way.
  build: >-
    Keep two tables indexed by speed rank, one for single runners and one for pairs. For each new runner, ask both for the sum below their rank. Then add the new runner and the new pairs. A Fenwick tree does each sum and each update in `log n` steps.
  corners: >-
    Equal speeds do not count as faster, so the sum must stop just below the runner's own rank. Speeds go up to a billion, so replace them with ranks first. The result needs a 64-bit number in C++.
complexity:
  time: O(n log n)
  space: O(n)
  why: One sort for the ranks, then a few tree operations per runner.
method:
  name: Longer chains from shorter ones
  spot:
    - You count chains of a fixed small length
    - Each item must beat the one before in position and value
    - You add up over all smaller values so far
  steps:
    - Replace the values by their ranks.
    - Keep one Fenwick tree for each chain length. At rank `r`, it holds the number of chains that end with this value.
    - For each new item, from long to short, ask for the sum below its rank. That is the number of longer chains it ends.
    - Add the new numbers to the trees.
  why: >-
    A trio that ends at a runner is a rising pair followed by this runner. The pair must end earlier and with a lower speed. The tree holds exactly the pairs that ended earlier, and the sum stops below the own rank. So each trio is counted once, at its last runner.
ways:
  - name: Three loops
    time: O(n³)
    note: A few hundred runners.
  - name: For each runner, scan everyone before
    time: O(n²)
    note: Up to about 10,000 runners.
  - name: Fenwick trees over the ranks
    time: O(n log n)
    note: A few steps for each runner.
tips:
  - Equal values are the usual trap. "Strictly" means that the sum ends at `rank - 1`.
  - 'With only three in a chain you can also fix the middle one: slower ones before it, times faster ones after it.'
  - The answer can reach about `n³ / 6`. Here it is above a thousand trillion, which is still exact in JavaScript.
twists:
  - change: Chains of length `k`
    then: Use `k - 1` trees, or one table for each length.
  - change: Pairs in the wrong order
    then: One tree is enough. For each item, count the larger ones before it. These pairs are called inversions.
  - change: The longest chain, not the number
    then: Store the maximum in place of the sum, or keep a list of best ends.
practice:
  name: Enemy is weak
  url: https://codeforces.com/problemset/problem/61/E
bug:
  hints:
    - All speeds in the samples are different. Try `2 2 2`.
    - Which ranks should the sum include for a runner with rank 5?
  broken: const below = own
  fixed: const below = own - 1
  why: The sum up to a runner's own rank includes earlier runners with the same speed. They are not slower, so the sum has to end one rank lower.
---
Before a race, `n` runners stand in a line. A coach wants to pick three of them for a photo, without changing their order in the line. From left to right, each of the three must be **strictly faster** than the one before.

Count the ways to pick the three runners.

## Input

The first line has `n`. The second line has the speed of each runner, from left to right.

## Output

Print the number of ways.

## Limits

- `1 ≤ n ≤ 200,000`
- Every speed is between `1` and `1,000,000,000`
