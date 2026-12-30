---
title: Widths on the copier
level: medium
topic: two-pointers
added: 2026-12-31T04:20:00+06:00
summary: Each button of a copier makes a picture some times wider. Find the n-th smallest width that you can reach.
time: 2
memory: 256
samples: 2
notes:
  - The first widths are 1, 2, 4, 5 and 8.
  - The first widths are 1, 3, 7 and 9.
hints:
  - How does a width come about? Take away the last button, and what is left?
  - Every width except 1 is an earlier width times one of the factors. So the next width is one of these products. Which ones do you have to look at?
  - For each button, only the smallest width that it has not used yet matters. Give each button a finger on the list of widths. Take the smallest product, add it to the list, and move every finger whose product was the same.
quiz:
  options: [heaps, number-theory, binary-search]
  tell: >-
    Several sorted rows must be read as one sorted row. Each row is the same list times another number, so a finger on the list is enough for each.
thinking:
  limits: >-
    You need up to 100,000 widths, but they can be as large as 1,000,000,000,000,000. So you cannot test all numbers one by one. With 50 buttons, 100,000 × 50 steps are fine.
  slow: >-
    Keep all products in one set. Take the smallest one, remove it, and add its products with all factors. If you look through the whole set each time, this works for a few thousand widths.
  pattern: >-
    All widths that end with a certain button form a sorted row, namely the list of all widths times its factor. The full list is all these rows merged into one, without repeats.
  build: >-
    Start the list with 1, and put one finger for each button on it. In each round, compute for each button its factor times the width under its finger. The smallest product is the next width. Then go through all buttons again. Every button that offered exactly this product moves its finger one place on. Stop when the list has n widths.
  corners: >-
    Two buttons can offer the same width, like 2 × 3 and 3 × 2. Both fingers have to move, or the width appears twice. The factors do not have to be primes, so a button with 6 can give the same width as the buttons with 2 and 3 together. For n = 1, the answer is 1.
complexity:
  time: O(n × k)
  space: O(n)
  why: Each new width needs one look at each of the k buttons. The fingers only move forward.
method:
  name: One finger for each source
  spot:
    - New values come from earlier ones
    - All values are wanted in sorted order
    - The same value can come about in several ways
  steps:
    - Start the list with the smallest value.
    - Let each source offer its next value.
    - Add the smallest offer to the list.
    - Move all sources that made this offer.
  why: >-
    Suppose the list is right up to some width. The next width w is an earlier width times some factor. This earlier width is in the list, and the finger of this button stands there or before it. It cannot have moved past it, because a finger only moves when its product has been added, and w is not in the list yet. If it stands before it, its offer would be smaller than w and not in the list, which cannot be, because w is the next width. So the button offers exactly w. No offer is smaller than w, so w is taken, and as all matching fingers move, it is taken only once.
ways:
  - name: Set of all products
    time: O(n² × k)
    note: Take the smallest one and add its products. Fine for small n.
  - name: Heap and a set against repeats
    time: O(n × k × log(n × k))
    note: The same idea with a fast smallest value, but up to n × k numbers wait in the heap.
  - name: One finger for each button
    time: O(n × k)
    note: Little memory, no heap and no set.
tips:
  - If sorted rows are built from the list that you are just writing, you can read and write it at the same time. Each finger is always behind the end.
  - Move every finger with the same offer, and repeats never get into the list. This is easier than removing them later.
  - With many sources, put the offers into a heap. Then each step costs only the logarithm of their number.
twists:
  - change: There are 5,000 buttons.
    then: Keep the offers in a heap, and take all equal ones from the top in each round.
  - change: You want to know how many widths are at most x.
    then: For two or three buttons, go through all powers directly. For more, build the list until x.
  - change: Each button may be used only once.
    then: This is another task. Each width belongs to a set of buttons, and you can grow the sets step by step in a heap.
practice:
  name: Super Ugly Number
  url: https://leetcode.com/problems/super-ugly-number/
bug:
  hints:
    - In the samples, no width within the first n can be reached in two ways.
    - Take the factors 2 and 3. What happens after the width 6?
  broken: 'fingers[offers.indexOf(next)]++'
  fixed: 'for (let i = 0; i < k; i++) if (offers[i] === next) fingers[i]++'
  why: The broken line moves only the first finger that offered the smallest width. If another button offered the same width, it offers it again in the next round, and the width gets into the list twice.
---
An old copier has `k` buttons. If you press the button with the factor `f`, the copy is `f` times as wide as the picture. You can put the copy in again and press another button, or the same one, as often as you like.

You start with a picture that is 1 centimetre wide. Write down all widths that you can reach, each one only once, from small to large. The width 1 is the first one.

Which width is at place `n`?

## Input

The first line has `n` and `k`. The second line has the `k` different factors.

## Output

Print the width at place `n`.

## Limits

- `1 ≤ n ≤ 100,000`
- `1 ≤ k ≤ 50`
- each factor is from `2` to `100`
- the answer is at most `1,000,000,000,000,000`
