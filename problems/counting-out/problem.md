---
title: Counting out
level: hard
topic: fenwick-trees
added: 2026-12-29T00:22:00+06:00
summary: Children stand in a circle, and each one who leaves shows a card that says how far to count next. Find the order.
time: 2
memory: 256
samples: 2
notes:
  - Child 3 leaves with a 5. Count 4, 5, 1, 2 and 4 again, so child 4 leaves. The 3 on this card leads to 5, 1 and 2. Child 2 has a 2, and the count is 5, then 1.
  - Child 1 shows a 4. Count 2, 3, 2, 3, so child 3 is next.
hints:
  - Write down the children who are still there, in order. At which place in this list is the finger?
  - When a child leaves, everyone behind moves up by one place. So the new place is easy to compute, even for huge cards. The hard part is to find out who stands there.
  - Keep a Fenwick tree with a `1` for each child who is still there. To find the child at some place, walk down the tree with steps of 131,072, 65,536 and so on.
quiz:
  options: [queues, linked-lists, number-theory]
  tell: >-
    You need the child at a certain place, while children leave from all over the list. A Fenwick tree can count who is still there and find a place in the same few steps.
thinking:
  limits: >-
    200,000 children, and cards up to a billion. Counting step by step is hopeless. Removing from the middle of an array moves up to 200,000 values each time, which is 20 billion moves in the worst case.
  slow: >-
    Keep the children in an array, compute the place, and cut the child out. The place is right, but each cut moves everyone behind it.
  pattern: >-
    Split the task in two. Where in the list is the next child? This is a small sum with a remainder. Who stands at this place? This is a question about a list with gaps. If you know how many children are left in each block, you can skip whole blocks until you reach the place.
  build: >-
    Let `place` count from `0`. When a child leaves, the next one moves up to the same place. So a card with `c` leads to `place + c - 1`, and the remainder by the number of children left takes you around the circle. Then walk down the Fenwick tree: take a big step if the block in front has too few children, and try half the step.
  corners: >-
    Take the remainder with the number of children after the last one has left. At the end nobody is left, so stop before a division by zero. Cards can be far larger than the circle.
complexity:
  time: O(n log n)
  space: O(n)
  why: Every child is found and removed once, with about 18 steps each.
method:
  name: Find the k-th one that is left
  spot:
    - Items leave from the middle of a list
    - You need the item at a certain place
    - The order of the others does not change
  steps:
    - Build a Fenwick tree with a `1` for each item.
    - Start at `0` with the largest power of two that fits.
    - If the block in front holds fewer items than you still need, step over it and subtract its count.
    - Halve the step until it is gone. The item is the next position.
    - Remove it by adding `-1`.
  why: >-
    The walk keeps one fact true: all items up to the current position come before the one you look for. A block is skipped only if it holds too few items, so the target is never inside. At the end no step is left, so the target is directly behind the current position.
ways:
  - name: Cut from an array
    time: O(n²)
    note: Fast moves in memory, so fine up to about 50,000.
  - name: A Fenwick tree with binary search
    time: O(n log² n)
    note: Ask for the count up to the middle, again and again. Easy to write.
  - name: Walk down the Fenwick tree
    time: O(n log n)
    note: The same tree, but one walk finds the place.
tips:
  - Count places from `0` when you use remainders. It avoids most off-by-one mistakes.
  - A Fenwick tree full of ones needs no loop of updates. Each entry is the lowest bit of its position.
  - Test with cards of `1` first. Then the children must leave in order.
twists:
  - change: The card has the same number for everyone, and you only want the last child
    then: No tree is needed. Go backwards from a circle with one child, and add the number each time.
  - change: Children can come back to their old place
    then: Add `+1` at their position. The search stays the same.
  - change: Turn around after each child
    then: Keep the direction, and subtract from the place when you count the other way.
practice:
  name: Josephus Problem II
  url: https://cses.fi/problemset/task/2163
bug:
  hints:
    - Let child 2 of a large circle leave first, and then look for a child behind the gap.
    - A block of four positions is skipped. Are there always four children in it?
  broken: need -= step
  fixed: need -= tree[at]
  why: A skipped block has `step` positions, but maybe fewer children. The broken line counts the gaps as children, so it finds a child too early.
---
`n` children stand in a circle, numbered from `1` to `n` clockwise. Each child has a card with a number.

First, child `s` leaves the circle and shows the card. If it says `c`, count `c` children clockwise, starting with the next one who is still there. The child you end on leaves and shows the next card. This goes on until nobody is left.

Find the order in which the children leave.

## Input

The first line has `n` and `s`. The second line has the `n` numbers on the cards, from child `1` to child `n`.

## Output

Print the `n` children on one line, in the order in which they leave.

## Limits

- `1 ≤ n ≤ 200,000`
- Every card has a number between `1` and `1,000,000,000`
