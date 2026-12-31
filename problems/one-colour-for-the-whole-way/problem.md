---
title: One colour for the whole way
level: hard
topic: trees
added: 2026-12-31T22:24:00+06:00
summary: Each path between the huts has a colour. How many paths must you repaint so that a certain way has only one?
time: 3
memory: 256
samples: 2
notes:
  - The way from 3 to 5 has the colours 2, 2, 1 and 2, so one path has to change. The way from 1 to 4 has only one path. From 1 to 1, there is no path at all.
  - The colours on the way from 1 to 4 are 1, 2 and 3, so two of the three paths have to change.
hints:
  - You know the colours on a way. Which colour should all paths get, and how many of them must change?
  - So you need the length of the way and the count of its most common colour. How often does a colour appear between hut 1 and some hut x? Can you prepare this for all huts?
  - The way from a to b goes up to the lowest hut that is above both, and down again. For each colour, take the count from hut 1 to a, add the count from hut 1 to b, and subtract the count from hut 1 to this highest point of the way twice.
quiz:
  options: [prefix-sums, segment-trees, union-find]
  tell: >-
    Questions about ways in a tree, with few colours and no changes. Counts from the top work like running totals, and the meeting point of both branches is taken away twice.
thinking:
  limits: >-
    There are up to 100,000 huts and 100,000 questions, and one way can have nearly 100,000 paths. So walking along each way is too slow. There are only 20 colours, so 20 counts for each hut make 2,000,000 numbers, which is fine.
  slow: >-
    For each question, walk from both huts upwards until they meet, and count the colours on the way.
  pattern: >-
    The best colour is the most common one, because every path with another colour has to change. The counts for a way can be put together from counts that start at the top, like the sum of a stretch from two running totals.
  build: >-
    Take hut 1 as the top, and walk through the tree. Each hut gets its depth and the counts of the hut above, with 1 more for the colour of the path between them. Also store the hut that is 1, 2, 4, 8 and so on steps above. For a question, find the lowest common hut with these jumps. Then compute the 20 counts, and subtract the largest one from the length of the way.
  corners: >-
    If a and b are the same, the way has no paths, and the answer is 0. The tree can be one long line, so use a list and not a recursion. The meeting point can be a or b itself, and the formula is still right.
complexity:
  time: O((n + q) × (c + log n))
  space: O(n × (c + log n))
  why: Each hut stores c counts and about 17 jumps. Each question looks at both once.
method:
  name: Counts from the top, meeting point twice
  spot:
    - Many questions about ways in a tree
    - The value of a way is a sum or a count
    - Nothing changes between the questions
  steps:
    - Store the sum from the top for each place.
    - Find the lowest common place above both ends.
    - Add both sums, and subtract the common part twice.
    - Do this for each kind of thing.
  why: >-
    All paths on the way that keep their colour have the same colour at the end. If you choose a colour, all paths of the way with other colours must change, and the others can stay. So the fewest changes are the length minus the largest count. Now to the counts. The way from the top to a passes the meeting point, and so does the way from the top to b. The parts above the meeting point are the same in both, and they are not on the way from a to b. Below it, both parts have no path in common, and together they are exactly the way. So adding both counts and subtracting the count of the shared part twice leaves the count on the way.
ways:
  - name: Walk along each way
    time: O(n × q)
    note: Go up from the deeper hut until both are equal. Good for testing.
  - name: Questions sorted by meeting point
    time: O(n × c + q × c)
    note: Find all meeting points with one walk and union-find, and keep only the counts that are needed. This saves the table of jumps.
  - name: Counts and jumps
    time: O((n + q) × (c + log n))
    note: Two tables, and each question is answered at once.
tips:
  - What running totals are for a row, sums from the top are for a tree. This works for everything that you can subtract.
  - With XOR in place of a sum, the shared part disappears by itself, and you do not even need the meeting point.
  - If the paths have the values and not the huts, store the value of a path at its lower hut.
twists:
  - change: Colours of single paths change between the questions.
    then: Use a Fenwick tree for each colour over the order of the walk. A change of one path adds to the whole branch below it.
  - change: The huts have colours, and not the paths.
    then: The meeting point belongs to the way now. So subtract its count once, and the count of the hut above it once.
  - change: There are 100,000 colours.
    then: The counts do not fit any more. Sort the questions into blocks, and move both ends of a way step by step, while you keep the counts up to date.
practice:
  name: Minimum Edge Weight Equilibrium Queries in a Tree
  url: https://leetcode.com/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/
bug:
  hints:
    - In the samples, each way passes hut 1, or it starts or ends there.
    - Two huts are far below hut 1 and close together. How often is the way above their meeting point counted?
  broken: 'most = Math.max(most, count(a, colour) + count(b, colour) - count(top, colour))'
  fixed: 'most = Math.max(most, count(a, colour) + count(b, colour) - 2 * count(top, colour))'
  why: The paths above the meeting point are in the count of a and in the count of b. They are not on the way, so they have to be taken away twice and not once.
---
In a nature park, `n` huts are joined by `n - 1` paths. There is exactly one way from each hut to every other one. Each path is marked with a colour.

The park wants to offer walks from hut to hut. It is confusing if the colour changes on a walk. So for some pairs of huts, the park asks how much work it would be to mark all paths on the way with the same colour.

For each question, find the smallest number of paths that have to be repainted. The questions have nothing to do with each other, and no path is really repainted.

## Input

The first line has `n` and `q`. Each of the next `n - 1` lines has three numbers `a`, `b` and `c`, a path with the colour `c` between the huts `a` and `b`. Each of the last `q` lines has two huts `a` and `b`.

## Output

For each question, print the smallest number of paths to repaint on its own line.

## Limits

- `1 ≤ n, q ≤ 100,000`
- `1 ≤ a, b ≤ n`
- `1 ≤ c ≤ 20`
