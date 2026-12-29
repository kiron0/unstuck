---
title: The long flower bed
level: medium
topic: fenwick-trees
added: 2026-12-29T20:17:00+06:00
summary: Again and again, a stretch of plants gets water. How much did another stretch get in total so far?
time: 3
memory: 256
samples: 2
notes:
  - The plants 2 to 4 get 5 litres each. Of the plants 1 to 3, only two of them were watered, so the sum is 10.
  - The plants 3 and 4 get 2 litres each, and then the plants 4 and 5 get 1 litre each. This makes 6 litres.
hints:
  - Write down how much water the first i plants got together. If you know this for each i, how do you answer a question about a stretch?
  - One watering begins at plant l. For a plant i behind it, the first i plants got v × (i - l + 1) litres of it. Which part of this depends on i, and which part does not?
  - It is v × i - v × (l - 1). So save the sum of all v in one tree and the sum of all v × (l - 1) in a second one. The end of a watering is the same thing with a minus, beginning at plant r + 1.
quiz:
  options: [backtracking, strings, matching]
  tell: >-
    Whole stretches change, and sums of stretches are wanted, in any order. Both can be described by a few changes at single places.
thinking:
  limits: >-
    There are 200,000 plants and 200,000 events. If each event goes through its whole stretch, this makes 40 billion steps.
  slow: >-
    Save the water of each plant. Add v to all plants of a stretch, and add up all plants for a question.
  pattern: >-
    A Fenwick tree changes one place and adds up a beginning, both in a few steps. Here, a whole stretch changes. So write each change as something that begins at one place and ends at another.
  build: >-
    Use two Fenwick trees. If v litres begin at place p, add v to the first tree at p, and v × (p - 1) to the second one at p. The first i plants got i × (sum of the first tree up to i) minus (sum of the second tree up to i). A watering from l to r begins with v at l and begins with -v at r + 1. A question from l to r is the sum up to r minus the sum up to l - 1.
  corners: >-
    A watering can end at the last plant, and then r + 1 is outside of the bed. The loops in the tree simply end at once there. The sums can be up to 40 trillion, so use 64 bits in C++. For a question that begins at plant 1, the sum up to 0 is 0.
complexity:
  time: O((n + q) log n)
  space: O(n)
  why: Each event changes or reads both trees at two places, with up to 18 steps each.
method:
  name: Two Fenwick trees for stretches
  spot:
    - A number is added to a whole stretch
    - Sums of stretches are wanted in between
    - A segment tree with marks would be more than you need
  steps:
    - Write a change as a beginning at l and an opposite one at r + 1.
    - Find the formula for the sum of the first i items.
    - Split it into a part with i and a part without i.
    - Keep one tree for each part.
  why: >-
    Take one beginning with v litres at place p. For i < p, it adds nothing, and the trees do not count it, because the sum up to i ends before p. For i ≥ p, it adds v to each plant from p to i, which is v × (i - p + 1) litres. The first tree gives v × i, and the second one takes away v × (p - 1). That is the same number. All beginnings are independent, so the sums over all of them are right as well.
ways:
  - name: Change each plant
    time: O(n × q)
    note: Good for checking.
  - name: Blocks of about 450 plants
    time: O(q × √n)
    note: Save one note for each full block, and handle the ends plant by plant.
  - name: A segment tree with marks
    time: O(q log n)
    note: Also works for other changes, such as setting a whole stretch to one value. More code and more memory.
  - name: Two Fenwick trees
    time: O(q log n)
    note: About ten lines, and very fast.
tips:
  - If only single plants are asked for, the first tree alone is enough.
  - Test a watering that covers the whole bed, and one that covers only the last plant.
  - Do not learn the formula by heart. Write down what one watering adds to the first i plants, and split it.
twists:
  - change: The question is about the wettest plant of a stretch.
    then: Sums do not help here. Use a segment tree with marks for the largest value.
  - change: The bed is a rectangle, and rectangles are watered.
    then: The same idea works in two directions. It needs four trees.
  - change: Plant l gets 1 litre, the next one 2 litres, and so on.
    then: The sum of the first i plants now has a part with i × i. Use a third tree.
practice:
  name: Horrible Queries
  url: https://www.spoj.com/problems/HORRIBLE/
bug:
  hints:
    - In the samples, the first plant of each question never got any water before.
    - The question is about the plants 2 to 3. Which beginnings do you need for this stretch?
  broken: 'answers.push(upTo(r) - upTo(l))'
  fixed: 'answers.push(upTo(r) - upTo(l - 1))'
  why: The broken line also takes away the water of plant l itself. But this plant belongs to the stretch, so you must stop one plant earlier.
---
A long flower bed has `n` plants in a row. A gardener waters them many times. Each time, all plants from `l` to `r` get `v` litres each.

In between, somebody asks how much water the plants from `l` to `r` got in total, from the beginning up to this moment.

Answer all questions. At first, no plant has got any water.

## Input

The first line has `n` and `q`. Then `q` lines describe what happens, in this order.

- `1 l r v` means that the plants from `l` to `r` get `v` litres each.
- `2 l r` is a question about the plants from `l` to `r`.

## Output

For each question, print the number of litres on its own line.

## Limits

- `1 ≤ n, q ≤ 200,000`
- `1 ≤ l ≤ r ≤ n`
- `1 ≤ v ≤ 1,000`
- there is at least one question
