---
title: Where the leaf can float
level: hard
topic: graphs
added: 2027-01-01T11:20:00+06:00
summary: Streams connect ponds in one direction. For each pond, count the ponds that a leaf from there can get to.
time: 3
memory: 256
samples: 2
notes:
  - From pond 1, the leaf can float to 3 and then to 4. From pond 2, it can float to 3 and 4 too. Pond 5 has no stream.
  - Every stream leads to a lower pond, and here they form one line from 3 to 1 to 2.
hints:
  - It is easy to find all ponds from one start. But what goes wrong if you add up the numbers of the next ponds?
  - Two streams can lead to the same pond later on, and then it would be counted twice. So you have to join sets and not numbers. How could you store a set in very little space?
  - Use one bit for each pond. Then 32 ponds fit into one number, and two sets are joined with OR, 32 ponds at a time. Go through the ponds so that all ponds further down are finished first.
quiz:
  options: [trees, prefix-sums, union-find]
  tell: >-
    Connections go in one direction and never in a circle, and each point asks what lies behind it. So work in an order in which everything behind is already known.
thinking:
  limits: >-
    There are up to 20,000 ponds and 100,000 streams. A search from each pond can take 20,000 × 100,000 = 2,000,000,000 steps. With bits, each stream needs 20,000 / 32 = 625 steps, so about 62,500,000 in total.
  slow: >-
    Start a search from each pond, and count the ponds that it visits.
  pattern: >-
    The set of a pond is the pond itself and everything in the sets of its next ponds. There are no circles, so these sets can be built from the lowest ponds up to the highest ones.
  build: >-
    Find an order in which every stream leads forwards. For this, take out ponds without an incoming stream again and again. Then go through this order from the back. Begin the set of each pond with its own bit, and join the set of each next pond with OR. At the end, count the bits of each set.
  corners: >-
    A pond without an outgoing stream counts only itself. There can be several streams between the same two ponds. The numbers of the ponds say nothing about their heights, so you really have to find the order.
complexity:
  time: O(n × (n + m) / 32)
  space: O(n² / 32 + m)
  why: Each stream joins two sets, and one step handles 32 ponds. The sets together need about 50 megabytes for 20,000 ponds.
method:
  name: One bit for each point, sets joined with OR
  spot:
    - What can be reached is asked for every point
    - Connections go in one direction without circles
    - There are some ten thousand points, not a million
  steps:
    - Find an order in which all connections go forwards.
    - Walk through it from the back.
    - Start each set with the point itself.
    - Join the sets of all next points with OR.
  why: >-
    A leaf from a pond either stays there or takes one of the streams. After this, it is in the next pond, and then it can get to exactly the ponds in the set of that pond. So the set of a pond is its own bit, joined with the sets of its next ponds. In the order, all next ponds come later. Since the walk starts at the back, their sets are complete when they are needed. OR puts a bit into the result if it is in at least one of the sets, and a pond that can be reached in several ways is still only one bit. So counting the bits gives the right number.
ways:
  - name: A search for each pond
    time: O(n × (n + m))
    note: Good for testing and for small maps.
  - name: Rows of bits
    time: O(n × (n + m) / 32)
    note: The same work, but 32 or 64 ponds at once.
  - name: In groups
    time: O(n × (n + m) / 32)
    note: Handle only 32 ponds as goals at a time, and repeat. This needs much less memory.
  - name: Good guesses
    time: O(k × (n + m))
    note: Give each pond a random number, and pass the smallest one upwards. After k rounds, the sizes can be estimated well. This is used for huge networks.
tips:
  - Ask if things can be counted twice. If they can, join sets and not numbers.
  - Check the memory before you start. With 20,000 ponds, 400,000,000 bits are 50 megabytes.
  - Python can use one large whole number as a row of bits. The sign | joins two of them very quickly.
twists:
  - change: The streams form a tree, so no pond can be reached in two ways.
    then: Now the numbers can simply be added up, and no bits are needed.
  - change: There can be circles.
    then: Shrink each group of ponds that reach each other into one pond first. Then the same method works, if each group counts with its size.
  - change: You are only asked if one pond can be reached from another one.
    then: After the same preparation, each question is a look at one single bit.
practice:
  name: Reachable Nodes
  url: https://cses.fi/problemset/task/2138
bug:
  hints:
    - In the samples, there is never more than one way between two ponds.
    - Let pond 1 lead to 2 and to 3, and let both of them lead to 4. What happens to the bit of pond 4?
  broken: 'for (let i = 0; i < words; i++) sets[own + i] ^= sets[other + i]'
  fixed: 'for (let i = 0; i < words; i++) sets[own + i] |= sets[other + i]'
  why: With XOR, a pond that is in both sets disappears again. OR keeps it, no matter how often it is added.
---
In the mountains, there are `n` ponds and `m` streams. Each stream flows from one pond down to a lower one. So water never flows in a circle.

If you drop a leaf into a pond, it stays there for a while. Then it floats along one of the outgoing streams to the next pond, and so on. You never know which stream it takes, or where it gets stuck.

For each pond, find out in how many different ponds the leaf could be seen if you drop it there. The pond where it starts counts as well.

## Input

The first line has `n` and `m`. Each of the next `m` lines has two numbers `a` and `b`, a stream from pond `a` down to pond `b`.

## Output

Print `n` numbers in one line, the answers for the ponds `1` to `n`.

## Limits

- `1 ≤ n ≤ 20,000`
- `0 ≤ m ≤ 100,000`
- the streams never form a circle
