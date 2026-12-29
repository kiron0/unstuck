---
title: Skis on the wall
level: hard
topic: segment-trees
added: 2026-12-29T18:17:00+06:00
summary: Skis stand along a wall in a rental shop. Which one is the k-th shortest between two places on the wall?
time: 3
memory: 256
samples: 2
notes:
  - The first four pairs have 170, 150, 180 and 160 centimetres. The second shortest one has 160.
  - Two pairs have the same length, and both count. In order, the lengths are 140, 155, 155 and 170.
hints:
  - If the question were always about the whole wall, you would sort once. For the first r places, which data structure could answer the question and also take in one more pair of skis?
  - A segment tree over the lengths counts how many skis have a length in each part. Walk down, to the left if at least k skis are there, and otherwise to the right. How do you get the counts for the places from l to r?
  - Count the skis at the first r places, and subtract the counts for the first l - 1 places. So you need the tree as it was after each place. One new pair changes only one way in the tree, so copy just these nodes and share the rest.
quiz:
  options: [stacks, greedy, network-flow]
  tell: >-
    Many questions about ranges, and each one asks for a place in sorted order. Counts for a range of places can be subtracted.
thinking:
  limits: >-
    There are 100,000 pairs of skis and 100,000 questions. To sort each range on its own takes billions of steps.
  slow: >-
    Copy the range for each question, sort it, and take the k-th one. Fine for a few hundred questions.
  pattern: >-
    Counts of a range are the difference of two beginnings, as with prefix sums. Here, the count is not one number but a whole tree. A tree that keeps all its old versions makes this possible, and each new version costs only one way from top to bottom.
  build: >-
    Sort the different lengths and number them. Start with an empty tree. For each place, make a new root. Go down to the number of this length, and copy each node on the way with a count that is higher by one. The other child of each node is shared with the old version. For a question, start at the roots of the versions r and l - 1. Subtract the counts of their left children. If at least k skis are there, go left in both versions. If not, reduce k by this number and go right in both.
  corners: >-
    Skis with the same length all count, so do not remove them. Take the version l - 1, and not l, because place l belongs to the range. When you go to the right, k must get smaller.
complexity:
  time: O((n + q) log n)
  space: O(n log n)
  why: Each place adds about 17 new nodes, and each question walks through about 17 levels.
method:
  name: A tree with all old versions
  spot:
    - Questions about a range and about an order at the same time
    - The state after each step is needed again later
    - Results of beginnings can be subtracted
  steps:
    - Number the values in sorted order.
    - Make a new version of the tree for each place, and copy only the changed way.
    - Take the versions at both ends of the range.
    - Walk down in both at once, and use the difference of the counts.
  why: >-
    The version r counts all skis at the places from 1 to r. If you subtract the version l - 1 node by node, you get exactly the tree that counts only the places from l to r. You never build this tree, because you need just one way through it. A change copies only the nodes above one leaf, and all others are the same in both versions. So nothing old is ever overwritten.
ways:
  - name: Sort each range
    time: O(q × n log n)
    note: Good for checking.
  - name: A tree with sorted lists, and a search for the answer
    time: O(q log³ n)
    note: Each node stores its part in sorted order. No old versions are needed, but it is slower.
  - name: All questions at once, sorted by a search with halves
    time: O((n + q) log² n)
    note: Works with a simple Fenwick tree if all questions are known.
  - name: A tree with all old versions
    time: O((n + q) log n)
    note: Answers one question after another. A wavelet tree does the same with less memory.
tips:
  - Store the nodes in three arrays, for the count and for both children. That is much faster than objects.
  - Node 0 can be the empty tree. Its children are 0 and its count is 0, so you never have to test for a missing child.
  - You need about n × 18 nodes. Compute this number before you create the arrays.
twists:
  - change: How many skis between two places are at most x centimetres long?
    then: Walk down to x in both versions, and add up the counts on the left.
  - change: Skis are replaced between the questions.
    then: Old versions are not enough. Use a Fenwick tree of such trees, or handle all questions at once.
  - change: How many different lengths are there between two places?
    then: Store the last place of each length in the versions, and count the places from l on.
practice:
  name: K-th Number
  url: https://www.spoj.com/problems/MKTHNUM/
bug:
  hints:
    - In the samples, each range begins at the first place.
    - The range begins at place 3. Which skis in the left part of the tree do not belong to it?
  broken: 'const inLeft = count[left[to]]'
  fixed: 'const inLeft = count[left[to]] - count[left[from]]'
  why: The broken line also counts the skis in front of the range. It forgets to subtract the version that ends just before the range.
---
In a rental shop, `n` pairs of skis stand along a wall, at the places `1` to `n`. You know the length of each pair.

`q` customers come to the shop. Each of them looks only at the places from `l` to `r`, and wants the `k`-th shortest pair there. Nobody takes the skis away. If several pairs have the same length, each of them counts.

How long are the skis that each customer wants?

## Input

The first line has `n` and `q`. The second line has the lengths of the `n` pairs. Each of the next `q` lines has `l`, `r` and `k`.

## Output

For each customer, print the length on its own line.

## Limits

- `1 ≤ n, q ≤ 100,000`
- `1 ≤ l ≤ r ≤ n`
- `1 ≤ k ≤ r - l + 1`
- each length is a number from `1` to `1,000,000,000`
