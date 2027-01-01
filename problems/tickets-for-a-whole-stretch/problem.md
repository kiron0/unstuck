---
title: Tickets for a whole stretch
level: hard
topic: segment-trees
added: 2027-01-01T16:14:00+06:00
summary: Some tickets lead to any town of a stretch, others start at any town of one. Find all cheapest prices.
time: 3
memory: 256
samples: 2
notes:
  - The third ticket leads from town 1 to town 3 for 2 coins. From there, the second ticket leads to town 4 for 1 more coin. Town 2 costs 5 coins with the first ticket.
  - The ticket leads from town 2 to town 1. No ticket leads to town 3.
hints:
  - Without the stretches, this is a usual search for the cheapest ways. How many single links would you get if you write out every stretch?
  - Each stretch can be put together from a few fixed blocks, as in a segment tree. Can a ticket lead to a block instead of to each town in it?
  - Use two trees over the same towns. In one of them, you may go down for free, from a block to its parts. In the other one, you may go up for free, from a town to the blocks around it. Which tree does each kind of ticket need?
quiz:
  options: [shortest-paths, union-find, dynamic-programming]
  tell: >-
    The links are about whole stretches of a line. A tree of blocks splits each stretch into a few parts, so a few links are enough instead of thousands.
thinking:
  limits: >-
    There are up to 50,000 towns and 50,000 tickets. Written out as single links, this can be 2,500,000,000 links. With blocks, each ticket needs at most about 30 links.
  slow: >-
    Write out one link for each town in each stretch, and search the cheapest ways with Dijkstra.
  pattern: >-
    Dijkstra does not care what a place means. So you can add extra places that stand for whole blocks of towns, and link them for free in the right direction.
  build: >-
    Build a tree of blocks over the towns. In the first copy, each block has free links down to its two halves. In the second copy, each half has a free link up to its block. The single towns are the same places in both copies. A ticket from a town to a stretch gets a link to each block of the stretch in the first copy. A ticket from a stretch to a town gets a link from each block in the second copy. Then run Dijkstra from the first town, and read the prices of the single towns.
  corners: >-
    The free links must go in one direction only in each copy. With one tree and both directions, all towns would be linked for free. The stretch of a ticket can hold its own town. Prices can add up to 50,000,000,000,000. A town that is never reached gets -1.
complexity:
  time: O((n + q log n) × log n)
  space: O(n + q log n)
  why: Each ticket makes up to 2 log n links. Dijkstra uses each link once and needs log n steps for it.
method:
  name: Blocks of a tree as extra places
  spot:
    - A link leads to all places of a stretch
    - Writing out all links takes too much room
    - The cheapest or shortest way is asked
  steps:
    - Build one tree with free links down.
    - Build one tree with free links up.
    - Let both share the single places.
    - Link each ticket with the blocks of its stretch.
    - Run Dijkstra on all places together.
  why: >-
    In the first copy, you can go from a block for free to exactly the towns in it. So a link to the blocks of a stretch leads to exactly the towns of this stretch, for the price of the ticket. In the second copy, you can reach a block for free from exactly the towns in it. So a link from the blocks of a stretch can be used from exactly these towns. You can go from the second copy to the first one only through a single town or through a ticket. Therefore each way through the new network is a way with real tickets and the same price, and each real way is also in the new network. So the cheapest prices are the same.
ways:
  - name: Write out all links
    time: O(n × q)
    note: Correct, but there are far too many links. Good for testing.
  - name: Two trees and Dijkstra
    time: O((n + q log n) × log n)
    note: Each ticket becomes a few links. The search itself stays the usual one.
  - name: Dijkstra that removes reached towns
    time: O((n + q) × log n)
    note: If all tickets lead to stretches, each town is reached only once at its best price. Then you can skip finished towns with union-find, without any tree.
tips:
  - Draw the two trees for four towns. Then it is clear in which direction each free link goes.
  - Give each ticket its links with the same function that splits a stretch for a question in a usual segment tree.
  - If one town leads to one town, this is a stretch of length 1. No extra case is needed.
twists:
  - change: Each ticket leads from any town of one stretch to any town of another one.
    then: Add one extra place for each ticket. Link the blocks of the first stretch to it, and link it to the blocks of the second stretch.
  - change: All tickets have the same price.
    then: The free links have price 0 and all others price 1. Use a list with two ends instead of a heap.
  - change: There are only tickets to a stretch, and all stretches start at the same town.
    then: No tree is needed. Link this town to the last town of each stretch, and give each town a free link to the one before it.
practice:
  name: Legacy
  url: https://codeforces.com/problemset/problem/786/B
bug:
  hints:
    - In the samples, each stretch of the second kind is put together from single towns only.
    - A ticket starts at any town from 1 to 4. This is one large block. Which copy of the block can you reach for free from town 2?
  broken: 'blocks(left, right, (block) => link(block, town, price))'
  fixed: 'blocks(left, right, (block) => link(upper(block), town, price))'
  why: The broken line uses the copy with the free links down. From a town, nothing leads up to a block there, so the ticket can hardly ever be used.
---
There are `n` towns along a river, with the numbers from `1` to `n`. A company sells `q` kinds of tickets, and there are two forms:

- `1 v l r w`: you travel from town `v` to any one town from `l` to `r`. The price is `w`.
- `2 v l r w`: you travel from any one town from `l` to `r` to town `v`. The price is `w`.

You can buy each ticket as often as you like. A ticket is good for one trip, in this direction only.

You start in town `s`. For each town, find the cheapest price to get there.

## Input

The first line has `n`, `q` and `s`. Each of the next `q` lines has one ticket: the form, then `v`, `l`, `r` and `w`.

## Output

Print `n` numbers on one line, the cheapest prices for the towns `1` to `n`. Print `-1` for a town that you cannot reach.

## Limits

- `1 ≤ n ≤ 50,000` and `1 ≤ q ≤ 50,000`
- `1 ≤ s, v ≤ n` and `1 ≤ l ≤ r ≤ n`
- `1 ≤ w ≤ 1,000,000,000`
