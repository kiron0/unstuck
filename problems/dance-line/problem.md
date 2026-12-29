---
title: Dance line
level: medium
topic: fenwick-trees
added: 2026-12-29T11:17:00+06:00
summary: Dancers can move from the front to the back of the line for free. How few swaps then put them in order of height?
time: 2
memory: 256
samples: 2
notes:
  - After two free moves, the line is 2, 1, 3, 4. One swap of the first two dancers puts it in order.
  - The line is already in order. No free move and no swap is needed.
hints:
  - Forget the free moves first. How many swaps of neighbours does a line need? Look at pairs in which the taller dancer stands in front.
  - One swap of neighbours can repair exactly one such pair. So the number of these pairs is the answer for a fixed line. A Fenwick tree counts them quickly.
  - A free move takes the first dancer away and puts the same dancer at the end. How many pairs disappear, and how many new ones come? You only need the height of this dancer.
quiz:
  options: [heaps, tries, backtracking]
  tell: >-
    You count pairs that stand in the wrong order. For that, you go through the line and ask how many taller ones have already passed.
thinking:
  limits: >-
    With 200,000 dancers, there are 20 billion pairs and 200,000 possible lines. So you can count the pairs only once, and each further line must follow in one step.
  slow: >-
    Count the wrong pairs again after each free move. Even with a Fenwick tree, that is 200,000 counts with about 3.5 million steps each.
  pattern: >-
    The number of swaps of neighbours that sort a line is its number of wrong pairs. A Fenwick tree over the heights counts them in one pass. After that, a small change of the line only changes the pairs of one dancer.
  build: >-
    Go through the line from left to right. For each dancer, ask the tree how many shorter ones came before, and all others before are taller. Add this number to the total. Then make the free moves one by one. A dancer with height h at the front stands in front of all h - 1 shorter ones, and these pairs disappear. At the end, all n - h taller ones stand in front. So the total changes by n + 1 - 2h.
  corners: >-
    The number of swaps can be about 20 billion, which does not fit into 32 bits. If several numbers of free moves give the same best result, take the smallest one. After n free moves, the line is the same as at the start, so n - 1 moves are enough.
complexity:
  time: O(n log n)
  space: O(n)
  why: The first count takes O(n log n), and each of the n free moves takes one step.
method:
  name: Count once, then follow the change
  spot:
    - You need a value for each rotation of a list
    - Two neighbouring rotations differ in only one item
    - Swaps of neighbours are counted
  steps:
    - Find a value that says how many swaps a fixed list needs.
    - Compute it once with a Fenwick tree.
    - Work out how it changes when the first item goes to the end.
    - Go through all rotations and keep the best value.
  why: >-
    A swap of two neighbours changes the order of only this one pair, so the number of wrong pairs falls by at most one. And as long as the line is not in order, there are two neighbours in the wrong order, so one swap can always repair a pair. That is why the number of wrong pairs is exactly the number of swaps. In a free move, all other dancers keep their order. Only pairs with the moved dancer change, and there each pair turns around.
ways:
  - name: Compare all pairs for each line
    time: O(n³)
    note: For checking small cases.
  - name: Count the pairs while merging
    time: O(n log n)
    note: Merge sort can count wrong pairs too. It replaces the tree for the first count.
  - name: Fenwick tree, then one step for each move
    time: O(n log n)
    note: Short and fast.
tips:
  - Test your formula for the change on a line with three dancers. A mistake by one is easy to make here.
  - After all n moves, the total must be the same as at the start. This is a good check of your code.
  - If the values are not 1 to n, replace them by their places in the sorted list first.
twists:
  - change: Several dancers can have the same height.
    then: Count only pairs in which the front one is really taller. For the change, count how many are shorter and how many are taller with a sorted list.
  - change: You can swap any two dancers, and not only neighbours.
    then: Then count circles. A line with c circles needs n - c swaps.
  - change: The line must match another given order.
    then: Rename the dancers by their places in the other order, and then sort.
practice:
  name: Shift and Inversions
  url: https://atcoder.jp/contests/abc190/tasks/abc190_f
bug:
  hints:
    - In both samples, only one number of free moves gives the best result.
    - Two different numbers of free moves need the same number of swaps. Which one must you print?
  broken: 'if (swaps <= best) {'
  fixed: 'if (swaps < best) {'
  why: The broken line also takes a later result that is only as good as the best one. But the group wants as few free moves as possible.
---
A dance group with `n` dancers stands in a line. They all have different heights, numbered from `1` for the shortest to `n` for the tallest. For the photo, the line must go from the shortest dancer at the front to the tallest one at the back.

First, the dancer at the front can walk to the back of the line. This can happen as often as you like, and it is free. After that, the group only swaps two neighbours at a time until the line is in order.

What is the smallest number of swaps? And how many free moves come first? If several numbers of free moves lead to the smallest number of swaps, take the smallest one.

## Input

The first line has `n`. The second line has the `n` heights, from the front to the back.

## Output

Print the number of swaps and the number of free moves, on one line.

## Limits

- `1 ≤ n ≤ 200,000`
- each number from `1` to `n` appears exactly once
