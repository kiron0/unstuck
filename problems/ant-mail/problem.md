---
title: Ant mail
level: hard
topic: trees
added: 2026-12-28T16:00:00+06:00
summary: Count the pairs of rooms in an ant nest that lie exactly k tunnels apart.
time: 2
memory: 512
samples: 2
notes:
  - The pairs are 1 and 4, 2 and 3, 3 and 5.
  - The two ends of the nest are only two tunnels apart.
hints:
  - Pick one room as the entrance. The path between two rooms goes up to some highest room and down again. Can you count the pairs by that room?
  - For each room, count how many rooms below it lie at each depth. A pair meets at the highest room of its path, with one part of `k` on each side.
  - Add the branches of a room one after another. Match the new branch with everything already there, then add it. That way every pair is counted once.
quiz:
  options: [graphs, prefix-sums, hashing]
  tell: >-
    The nest is connected and has no loops, so there is exactly one path between two rooms. Every path has one highest room, and that is where the answers of two branches come together.
thinking:
  limits: >-
    50,000 rooms, and `k` is at most 100. A search from every room takes over a billion steps. The small `k` hints at a table with one entry per room and distance.
  slow: >-
    Start a search in every room and stop at depth `k`. In a bushy nest each search still sees nearly every room, and neighbours see almost the same ones.
  pattern: >-
    In a tree, solve the branches first and combine them at the room above. For counting paths, the only thing to know about a branch is how many rooms it has at each depth.
  build: >-
    Let `reach[d]` be the number of rooms `d` levels below a room, with `reach[0] = 1` for the room itself. When a branch joins, a room at depth `d` in it is `d + 1` below the upper room, so it needs partners at depth `k - 1 - d`. Count them first, then add the branch, shifted by one.
  corners: >-
    Count before you add, or rooms of the same branch are paired with each other. A nest can be one long tunnel, so a recursive walk may run out of stack. Go through the rooms in search order and handle them backwards.
complexity:
  time: O(n × k)
  space: O(n × k)
  why: Each tunnel combines two tables of size k once.
method:
  name: Join branches at the top room
  spot:
    - You count pairs or paths in a tree
    - A path is described by one small number, such as its length
    - The number `k` in the limits is far smaller than `n`
  steps:
    - Choose any room as the root and write down the rooms in search order.
    - Give each room a table with the number of rooms at each depth below it. At first it only holds the room itself.
    - Go through the order backwards, so that a branch is complete before it joins the room above.
    - When a branch joins, first count the pairs between the branch and everything already there. Then add the branch to the table.
  why: >-
    Every path has exactly one highest room. It is counted there, when the second of its two branches joins. It cannot be counted earlier, because its ends are not in the same table yet, and not later, because pairs are only made between a new branch and older ones.
ways:
  - name: Search from every room
    time: O(n²)
    note: Fine for a few thousand rooms, and the best test for the fast version.
  - name: A depth table for each room
    time: O(n × k)
    note: Short code. It needs a small `k`.
  - name: Split at the centre again and again
    time: O(n log n)
    note: Works for any `k`, but it takes much more code.
tips:
  - Test with a long chain and with a star. The chain breaks recursion, and the star breaks code that compares every branch with every other one.
  - Write the two loops, one for counting and one for adding, under each other and never in one. One mixed loop pairs a branch with itself.
  - A table with `n × (k + 1)` numbers fits in memory here. If it does not, free the table of a branch as soon as it has joined.
twists:
  - change: Pairs at most `k` apart
    then: Keep running totals over the depth table, so that one lookup gives all partners up to a depth.
  - change: '`k` can be as large as `n`'
    then: Keep the table of the deepest branch and add the shorter ones to it. All joins together then cost only about `n` steps.
  - change: Tunnels have different lengths
    then: The depth is no longer a small number, so split the tree at its centre and use a map of distances.
practice:
  name: Distance in Tree
  url: https://codeforces.com/problemset/problem/161/D
bug:
  hints:
    - In the samples, no room has three branches below it. Try a room with three neighbours and `k = 2`.
    - The second branch joins. What happens to the rooms of the first one?
  broken: reach[up + d + 1] = reach[at + d]
  fixed: reach[up + d + 1] += reach[at + d]
  why: The broken line replaces the counts of the earlier branches with those of the newest one. A third branch then finds partners only in the second.
---
An ant nest has `n` rooms and `n - 1` tunnels. Every room can be reached from every other room.

Ants pass on mail best when two rooms are **exactly** `k` tunnels apart along the shortest way. Count the pairs of rooms with that distance. The order inside a pair does not matter.

## Input

The first line has `n` and `k`. Each of the next `n - 1` lines has two rooms that are joined by a tunnel.

## Output

Print the number of pairs.

## Limits

- `2 ≤ n ≤ 50,000`
- `1 ≤ k ≤ 100`
