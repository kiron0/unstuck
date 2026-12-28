---
title: Full vans
level: hard
topic: backtracking
added: 2026-12-28T21:35:00+06:00
summary: Spread a few heavy boxes over some vans with limited space, so that the heaviest van is as light as possible.
time: 2
memory: 256
samples: 2
notes:
  - One van takes 7 and 3, the other takes 6 and 4. Both carry 10.
  - Each van has room for one box, so the heaviest box decides.
hints:
  - There are at most 13 boxes. Could you try every way to spread them? How many ways are there?
  - Place the boxes one after another. When is it already clear that a half-finished plan cannot beat the best one so far?
  - Stop as soon as a van reaches the best result. And when two vans look exactly the same, putting the box into either of them gives the same plans, so try only one.
quiz:
  options: [binary-search, greedy, bitmask-dp]
  tell: >-
    There are very few items and no safe rule for choosing. You try the choices one by one, and most of the work is to notice early that a path is hopeless.
thinking:
  limits: >-
    13 boxes and 13 vans. Without any thought, that is 13 to the power of 13 plans. The small limit says that a search is fine, but it has to skip nearly everything.
  slow: >-
    Give each box to each van and look at the result at the end. You notice only at the last box that the second one already made a van too heavy.
  pattern: >-
    A search is a tree of choices, and cutting a branch near the root saves a whole forest. Two cuts are strong here. A plan that is already as bad as the best one is dead. And equal vans lead to mirror images of the same plan.
  build: >-
    Sort the boxes from heavy to light, so that bad plans fail early. Place the next box into each van that has room and stays below the best result. Go deeper, then take the box out again. After the last box, the plan is the new best.
  corners: >-
    Two vans are equal only when both the weight and the number of boxes are the same. A van with the same weight but fewer boxes has more room. Always undo a step completely before you try the next one.
complexity:
  time: O(k^n) at worst
  space: O(n + k)
  why: The worst case sounds terrible, but the two cuts remove almost all plans.
method:
  name: Search and cut
  spot:
    - The number of items is tiny, about 10 to 15
    - No rule tells you the right choice
    - You can tell early that a plan is bad
  steps:
    - Place the items one after another, the hard ones first.
    - Before each step, ask whether this plan can still beat the best one. If not, turn back.
    - Among choices that look the same, try only one.
    - Undo each step before you try the next one.
  why: >-
    A cut removes only plans that are not better than a known one, or plans that are a mirror image of one you try. The total in a van never falls when you add boxes, so a plan that is too heavy stays too heavy. So at least one of the best plans is always reached.
ways:
  - name: Give each box to each van
    time: O(kⁿ)
    note: Up to about 8 boxes.
  - name: Best result for each set of boxes and number of vans
    time: O(3ⁿ × k)
    note: Safe for 13 boxes, and the time never depends on luck.
  - name: A search with cuts
    time: hard to say
    note: Very fast on most inputs, and easy to extend.
tips:
  - Sort from heavy to light. The first few decisions then settle most of the plan.
  - Count how often your search calls itself, on a bad input. That number tells you more than any formula.
  - Good bad inputs for this task are boxes of nearly equal weight. They give the first cut little to work with.
twists:
  - change: Can every van carry the same?
    then: 'The goal is known: the total divided by `k`. A van that is filled exactly is never touched again.'
  - change: Every van has a limit, and you want the fewest vans
    then: Go through sets of boxes, and store the number of vans and the space left in the last one.
  - change: Thousands of boxes
    then: An exact answer is out of reach. Placing the heaviest box into the lightest van gives a good one.
practice:
  name: Find Minimum Time to Finish All Jobs
  url: https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/
bug:
  hints:
    - The number of boxes in a van hardly matters in the samples. Try boxes where one weighs as much as two others together.
    - When do two vans really look the same to the next box?
  broken: const look = weight[van]
  fixed: const look = weight[van] * 100 + boxes[van]
  why: The broken line skips a van when another one has the same weight. But a van with one heavy box still has more room than a van with two light ones, so a good plan can get lost.
---
You move house with `n` boxes and `k` vans. Every van has room for at most `c` boxes, and every box must go into some van. Vans may stay empty.

The heaviest van decides how fast you can drive. Spread the boxes so that the total weight in the heaviest van is as low as possible.

## Input

The first line has `n`, `k` and `c`. The second line has the weight of each box.

## Output

Print the total weight in the heaviest van.

## Limits

- `1 ≤ k ≤ n ≤ 13`
- `1 ≤ c ≤ n`, and all boxes fit: `k × c ≥ n`
- Every box weighs between `1` and `1,000,000`
