---
title: Every cable gets its turn
level: hard
topic: union-find
added: 2026-12-31T06:20:00+06:00
summary: Join all villages with cables as cheaply as possible. For each cable, how much does it cost if this one must be used?
time: 3
memory: 512
samples: 2
notes:
  - The cheapest network costs 1 + 2 + 3 = 6. If the cable for 4 must be used, it replaces the one for 2. The cable for 7 replaces the one for 3.
  - There is only one possible network.
hints:
  - Start with the cheapest network of all. What happens if you add one more cable to it?
  - There is a ring now, and you can take out one other cable of this ring. Which one do you choose?
  - The most expensive one. So for each cable, you need the largest price on the way between its two ends in the cheapest network. This is also the price at which both ends came into the same group while you built the network. Can the groups remember this?
quiz:
  options: [shortest-paths, graphs, trees]
  tell: >-
    Groups grow together from cheap to expensive, and the question is when two places came into the same group.
thinking:
  limits: >-
    There are up to 100,000 villages and 200,000 cables. Building a new network for each cable takes 200,000 × 200,000 steps. After building one network, each cable should take only a few steps.
  slow: >-
    For each cable, put it into the network first, and then add the others from cheap to expensive. This is fine for about 1,000 cables.
  pattern: >-
    The best network with a given cable differs from the cheapest one in only one cable. And the one that leaves is the most expensive one on the way between both ends.
  build: >-
    Sort the cables by price. Keep groups of villages, each as a tree with a head. When a cable joins two groups, put the head of the smaller group below the head of the larger one, and write the price on this link. Do not shorten any ways. The links on the way up never get cheaper. To answer for a cable, start at both ends and always climb the link with the smaller price, until both climbers meet. The last price is the largest one on the way. The answer is the total minus this price plus the price of the cable.
  corners: >-
    For a cable of the cheapest network, both prices are equal, and the answer is the total. Several cables can have the same price, and several can join the same two villages. The heads need an endless price, so that nobody climbs above them.
complexity:
  time: O((n + m) log n)
  space: O(n + m)
  why: The smaller group always goes below the larger one, so no village has more than log n links above it.
method:
  name: Groups that remember when they were joined
  spot:
    - Cheapest network with one change
    - Largest value on the way between two places
    - Things are joined in sorted order
  steps:
    - Join from cheap to expensive.
    - Put the smaller group below the larger one.
    - Write the price on the new link.
    - Climb from both ends until they meet.
  why: >-
    Add a cable to the cheapest network, and remove the most expensive other cable of the ring. No network with this cable can be cheaper, because any such network could otherwise be turned into one without it that is cheaper than the cheapest. The largest price on the way between two villages is the price at which both came into one group, because all cables on the way were used by then, and before the last of them they were still apart. In the tree of links, the villages in a group at price p are those that can be reached by links with a price up to p. Links further up were made later, so they are not cheaper. So if you always climb the cheaper link, both climbers meet exactly at the price that joined them.
ways:
  - name: New network for each cable
    time: O(m²)
    note: Sort once, and then join the groups again for each cable. Good for testing.
  - name: Cheapest network with doubled steps
    time: O((n + m) log n)
    note: Hang up the network as a tree, and store the largest price for 1, 2, 4, 8 steps up. More code, but it works for any tree.
  - name: Groups with prices on their links
    time: O((n + m) log n)
    note: Only a few lines more than building the network.
tips:
  - Union-find without shortened ways is still fast if the smaller group goes below the larger one. In return, its links keep the history.
  - With times in place of prices, the same trick tells you since when two people have been connected.
  - Look at how one change affects the best solution before you compute everything again.
twists:
  - change: Which is the second cheapest network?
    then: Take the smallest answer among all cables that are not in the cheapest one.
  - change: For each cable of the cheapest network, how much more does it cost if it breaks?
    then: Now each of the other cables can replace all more or equally cheap ones on its way. Go through them from cheap to expensive, and mark the ways.
  - change: How expensive can a cable become and still be in a cheapest network?
    then: Up to the largest price on the best other way between its ends.
practice:
  name: Minimum spanning tree for each edge
  url: https://codeforces.com/problemset/problem/609/E
bug:
  hints:
    - In the samples, no village ever has two links above it.
    - The program shortens the way to the head. What happens to the price on the link that is skipped?
  broken: 'while (above[village] !== village) village = above[village] = above[above[village]]'
  fixed: 'while (above[village] !== village) village = above[village]'
  why: The broken line moves a village directly below a higher one, but the price on its link stays the old, smaller one. So the higher price on the skipped link is lost, and the answer is too large.
---
There are `n` villages, and `m` cables could be laid between them. Each cable joins two villages and has a price. In the end, every village must be connected with every other one, directly or through other villages.

The mayors argue about the plan. Each cable has its fans, and they want it to be in the network, no matter what. So for each cable, find out how much the cheapest network costs if this cable must be used.

## Input

The first line has `n` and `m`. Each of the next `m` lines has a cable with three numbers `a`, `b` and `c`. It joins the villages `a` and `b`, and its price is `c`.

Several cables can join the same two villages. No cable joins a village with itself. With all cables together, every village is connected.

## Output

For each cable, print the price of the cheapest network that uses it, each on its own line, in the order of the input.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ m ≤ 200,000`
- `1 ≤ c ≤ 1,000,000`
