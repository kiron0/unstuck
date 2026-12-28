---
title: Farthest friends
level: medium
topic: trees
added: 2026-12-28T22:26:00+06:00
summary: Find the two villages that are farthest apart, and count how many pairs share that distance.
time: 2
memory: 256
samples: 2
notes:
  - The way from village 1 over village 2 to village 3 is 5 + 5 long. Nothing else is that far apart.
  - Village 4 is 14 kilometres away from village 2 and just as far from village 3.
hints:
  - The longest way has a highest village, seen from any village you call the top. What do the two parts below it look like?
  - Each part goes down as deep as it can. So for each village, you need the deepest way down, and the best partner for it in another branch.
  - Let the branches join a village one after another. Before a branch joins, combine its depth with the deepest one so far. For the count, also remember how many villages lie that deep.
quiz:
  options: [graphs, shortest-paths, dynamic-programming]
  tell: >-
    There is exactly one way between two villages, and you want the longest of all these ways. In a tree, it goes up to one village and down again, so two deep branches decide it. This is the diameter of a tree.
thinking:
  limits: >-
    100,000 villages make 5 billion pairs. One walk through all villages is cheap, and you can afford a few of them.
  slow: >-
    Start a search in every village and note the farthest one. Each search walks over the whole valley, although the searches of two neighbours differ in one path only.
  pattern: >-
    Hang the tree up at any village. The longest way turns around at one place, and from there it goes down into two different branches. In each branch only the deepest villages can be its end. So a branch tells you everything with two numbers: how deep it is, and how many villages are that deep.
  build: >-
    Go through the villages from the bottom to the top. When a branch joins, its depth plus the length of the path is `far`. Together with the deepest one so far, this gives a way through the upper village. Longer than the best: start counting again. Equal: add the product of the two counts. Then update the depth and the count of the upper village.
  corners: >-
    A village is its own deepest place at first, with depth `0` and count `1`. That covers ways that end at the upper village. Three branches of the same depth give three pairs, not two, so equal depths must be added up. A star has 5 billion longest ways, which is more than 32 bits.
complexity:
  time: O(n)
  space: O(n)
  why: Every path joins one branch to its upper village, with a fixed number of steps.
method:
  name: Two deepest branches
  spot:
    - You want the longest way in a tree
    - A way may start and end anywhere
    - There is only one way between two places
  steps:
    - Choose any place as the top, and write down the places in search order.
    - Give each place the depth `0`. Go through the order backwards, so that each branch is complete before it joins.
    - When a branch joins, first combine it with the deepest branch so far, and compare with the best answer.
    - Then let the upper place keep the larger depth.
  why: >-
    Every way has exactly one highest place. If a longest way did not use the deepest end in one of its two branches, a deeper end would make it longer, and that is impossible. So looking only at the deepest villages loses nothing. Each longest way is counted once, at its highest place, when the later of its two branches joins.
ways:
  - name: A search from every village
    time: O(n²)
    note: Up to about 5,000 villages, and a good test.
  - name: Two searches
    time: O(n)
    note: Go to the farthest village from anywhere, then to the farthest one from there. Very short, but it only gives the length.
  - name: Join the branches
    time: O(n)
    note: One pass, and it can count or carry other facts.
tips:
  - Combine first and update afterwards. In the other order, a branch is paired with itself.
  - Test a star, a chain and a single path. The star has the most longest ways, the chain is the deepest.
  - The two-search trick only works when no length is negative. Check that before you use it.
twists:
  - change: Only the length is asked
    then: Use two searches. The end of the first one is always an end of some longest way.
  - change: How far is the farthest village from each village?
    then: Take one longest way. The farthest village is always one of its two ends, so two more searches are enough.
  - change: Build one new path so that the valley stays as small as possible
    then: Connect the middles of the two longest ways.
practice:
  name: Tree Diameter
  url: https://cses.fi/problemset/task/1131
bug:
  hints:
    - In the samples, no village has three branches of the same depth. Try a village with three equal neighbours.
    - Two branches are equally deep. How many villages are that deep now?
  broken: 'else if (far === deepest[up]) many[up] = many[place]'
  fixed: 'else if (far === deepest[up]) many[up] += many[place]'
  why: The broken line forgets the villages of the earlier branches when a new branch is just as deep. A third branch then finds only the partners from the second one.
---
A valley has `n` villages and `n - 1` paths. There is exactly one way between any two villages.

Two friends like walking to each other, and the longer the way is, the better. So they want to live as far apart as possible.

Find the longest distance between two villages, and count the pairs of villages that are exactly this far apart. The order inside a pair does not matter.

## Input

The first line has `n`. Each of the next `n - 1` lines has `a`, `b` and `c`: a path of `c` kilometres connects villages `a` and `b`.

## Output

Print two numbers: the longest distance and the number of pairs.

## Limits

- `2 ≤ n ≤ 100,000`
- Every path is between `1` and `1,000` kilometres long
