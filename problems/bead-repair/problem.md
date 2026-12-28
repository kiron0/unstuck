---
title: Bead repair
level: medium
topic: dynamic-programming
added: 2026-12-29T02:17:00+06:00
summary: Turn one chain of beads into another. Adding, removing and swapping a bead all have their own price.
time: 2
memory: 256
samples: 2
notes:
  - Remove the b after the first bead, and add a b after the c. That costs 2 and 2. To swap the two beads in the middle would cost 3 each.
  - One more bead is enough, and it costs 1.
hints:
  - Look only at the last bead of each chain. What can happen to them? There are not many cases.
  - After you decide about the last beads, the rest is the same problem with shorter chains. How many different pairs of shorter chains are there?
  - Let `cost[i][j]` be the lowest price to turn the first `i` beads of the old chain into the first `j` beads of the new one. It depends on three neighbours in this table.
quiz:
  options: [greedy, two-pointers, strings]
  tell: >-
    Two sequences are compared, and at each place you can choose between a few steps with a price. What is left depends only on two positions, so a table with two sides holds everything.
thinking:
  limits: >-
    Each chain has up to 2,000 beads. That gives 4 million pairs of positions, which is fine if each pair takes a few steps. The number of ways to repair a chain is far beyond any limit.
  slow: >-
    At each bead, try all three repairs and continue with the rest. Different ways reach the same two positions again and again, and each time the same rest is solved.
  pattern: >-
    The beads before a position are finished, and nobody asks how. Only the two positions and the price so far count. So for each pair of positions, keep the lowest price. This table is called edit distance.
  build: >-
    Think about the last old bead and the last new bead. Either they become one bead, which is free if they are equal and costs a swap if not. Or the old bead is removed. Or the new bead is added. Each case leads to a smaller table entry, and you take the cheapest one. Row by row, the last row is all you need to remember.
  corners: >-
    The borders of the table matter. To make `j` beads out of nothing, you add `j` beads. To make nothing out of `i` beads, you remove `i` beads. These prices are different. A swap can be dearer than removing and adding together, and the minimum handles that without extra care.
complexity:
  time: O(n × m)
  space: O(m)
  why: n and m are the lengths of the chains. Each pair of positions compares three prices, and only two rows are kept.
method:
  name: Decide about the last items
  spot:
    - Two sequences, and one has to become the other
    - A few kinds of steps, each with a price
    - The order of the items stays the same
  steps:
    - Let `cost[i][j]` stand for the first i and the first j items.
    - Fill the borders, where one of the two is empty.
    - For all other pairs, list what can happen to the last items, and take the cheapest case.
    - Go row by row, so that all three neighbours are ready.
  why: >-
    In the cheapest repair, the last new bead is either added or made out of an old one. If it is made out of an older bead than the last, then the last old bead must have been removed, because beads never change their order. So the three cases cover everything. The rest of each case must be cheapest too, or you could improve the whole.
ways:
  - name: Try every repair
    time: exponential
    note: Only for chains with about 10 beads.
  - name: Remember solved pairs
    time: O(n × m)
    note: The same idea from the end to the start. Deep calls can be a problem.
  - name: The full table
    time: O(n × m)
    note: Needed if you also want to show the repairs.
  - name: Two rows
    time: O(n × m)
    note: The same result, with very little memory.
tips:
  - Write down in words what one entry means. The borders and the three cases follow from this sentence.
  - When the kinds of steps have different prices, test with three very different numbers. A mix-up is invisible when they are equal.
  - For strings that are almost equal, only entries near the diagonal matter. Then a narrow band is enough.
twists:
  - change: Show the repairs, not only the price
    then: Keep the full table and walk back from the last entry. In each step, go to the neighbour that explains the price.
  - change: Two beads next to each other may change places for a price
    then: Add a fourth case that looks back two beads in both chains.
  - change: Find the piece of a long chain that is cheapest to turn into the new one
    then: Beads before and after the piece are free. Fill that border with zeros, and take the best value on the opposite side.
practice:
  name: Edit Distance
  url: https://cses.fi/problemset/task/1639
bug:
  hints:
    - In the first sample, adding and removing cost the same. In the second, both chains begin with the same bead.
    - The first row turns an empty chain into the first `j` beads of the new chain. Which kind of step is needed?
  broken: 'let cost = Array.from({ length: wanted.length + 1 }, (_, j) => j * remove)'
  fixed: 'let cost = Array.from({ length: wanted.length + 1 }, (_, j) => j * add)'
  why: The first row starts with no beads at all, so every bead must be added. The broken line takes the price for removing.
---
A jeweller has a chain of beads and wants to turn it into another one. Each kind of bead is written as a letter. There are three kinds of repairs:

- Add a new bead at any place, for `a` coins.
- Remove a bead, for `r` coins.
- Swap a bead for one of another kind at the same place, for `s` coins.

Find the lowest price to turn the old chain into the new one.

## Input

The first line has `a`, `r` and `s`. The second line has the old chain, and the third line has the new chain.

## Output

Print the lowest total price in coins.

## Limits

- Each chain has between `1` and `2,000` beads
- All beads are letters from `a` to `z`
- `1 ≤ a, r, s ≤ 1,000`
