---
title: How many smaller ones follow
level: medium
topic: fenwick-trees
added: 2027-01-01T21:12:00+06:00
summary: For each parcel on a belt, count the lighter parcels that come after it.
time: 2
memory: 256
samples: 2
notes:
  - After the parcel of 5, the parcels of 2 and 1 are lighter. After 2, only 1 is lighter. After 6, again only 1. Nothing comes after the last one.
  - The weights only go up, so no parcel has a lighter one behind it.
hints:
  - Go through the row from the back. What do you need to know about the parcels that you have already seen?
  - You need to count how many of them are lighter than the current one. If you had one counter for each weight, which counters would you add up?
  - The weights are large, but there are at most n different ones. Replace each weight by its place in sorted order. Then a Fenwick tree can count and add up quickly.
quiz:
  options: [stacks, two-pointers, prefix-sums]
  tell: >-
    Items are added one after the other, and each time you ask how many of them are below a value. A Fenwick tree over the values does both in few steps.
thinking:
  limits: >-
    There are up to 200,000 parcels, so there are about 20,000,000,000 pairs. With a Fenwick tree, each parcel needs about 2 × 18 steps.
  slow: >-
    For each parcel, go through all later ones and count the lighter ones.
  pattern: >-
    Only the parcels behind the current one count. From the back, these are just the ones you have already seen, so you need a collection that grows and can answer how many are smaller.
  build: >-
    Sort the different weights and give each one a rank. Go from the last parcel to the first. Ask the tree for the number of parcels with a smaller rank. This is the answer for this parcel. Then add the parcel to the tree at its own rank.
  corners: >-
    Parcels with the same weight do not count as lighter. So ask only up to the rank before. The weights can be up to 1,000,000,000, so they cannot be used as places directly. The last answer is always 0.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes O(n log n), and each parcel needs one question and one change in the tree.
method:
  name: From the back with counts by rank
  spot:
    - Each item is compared with all later ones
    - Only smaller or larger matters
    - There are too many pairs
  steps:
    - Replace the values by their ranks.
    - Go through the row from the back.
    - Ask how many seen ones have a smaller rank.
    - Add the item to the tree.
  why: >-
    When the walk comes to a parcel, the tree holds exactly the parcels behind it, each at its rank. A parcel is lighter exactly when its rank is smaller, since the ranks have the same order as the weights, and equal weights have the same rank. So the sum of the counters below the rank is the number of lighter parcels behind. The Fenwick tree gives this sum correctly after each change. The parcel itself is added only after its own question, so it does not count for itself but for all parcels before it.
ways:
  - name: Compare all pairs
    time: O(n²)
    note: Good for testing and for short rows.
  - name: Sort by joining halves
    time: O(n log n)
    note: While two sorted halves are joined, count how many items of the right half jump over each item of the left half.
  - name: Fenwick tree over the ranks
    time: O(n log n)
    note: Short, and easy to change for similar questions.
tips:
  - If a question is about everything after an item, walk from the back.
  - If only the order of values matters, replace them by their ranks.
  - The sum of all answers is the number of pairs in the wrong order, so you get this for free.
twists:
  - change: The lighter parcels before each parcel are counted.
    then: Walk from the front instead. Nothing else changes.
  - change: Count only parcels that are at most half as heavy.
    then: Ask for the largest rank whose weight is small enough. Find it by halving.
  - change: The parcels must be at most k places behind.
    then: When the walk moves on, take the parcel that is now too far away out of the tree.
practice:
  name: Count of Smaller Numbers After Self
  url: https://leetcode.com/problems/count-of-smaller-numbers-after-self/
bug:
  hints:
    - In the samples, all weights are different.
    - Two parcels have the same weight. Is the second one lighter than the first one? Up to which rank does the broken code count?
  broken: 'answers[i] = countUpTo(rank)'
  fixed: 'answers[i] = countUpTo(rank - 1)'
  why: The count must stop before the rank of the parcel itself. The broken line also counts parcels with the same weight.
---
On a long belt, `n` parcels lie one after the other. You know the weight of each one.

For each parcel, count the parcels that come later on the belt and are lighter. Parcels with the same weight are not lighter.

## Input

The first line has `n`. The second line has the `n` weights in order.

## Output

Print `n` numbers on one line, the count for each parcel.

## Limits

- `1 ≤ n ≤ 200,000`
- the weights are from `1` to `1,000,000,000`
