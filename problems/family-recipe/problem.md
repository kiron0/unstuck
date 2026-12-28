---
title: Family recipe
level: hard
topic: trees
added: 2026-12-28T16:05:00+06:00
summary: Every recipe was changed from an older one. For two recipes, find the newest one that both come from.
time: 2
memory: 256
samples: 2
notes:
  - Recipes 4 and 5 were both changed from recipe 2. Recipes 4 and 6 meet at recipe 1. Recipe 5 comes from recipe 2 itself.
  - A recipe also comes from itself.
hints:
  - Follow both recipes back, one step at a time. When could they meet, and what makes this slow?
  - Bring both to the same level first. Then step back together until they are the same. Can you take larger steps than one?
  - Store for every recipe where you land after 1, 2, 4, 8 and more steps back. Take the large steps first, and only when the two would still be different.
quiz:
  options: [union-find, linked-lists, fast-powers]
  tell: >-
    Every item has one older item, so the items form a tree. The point where two paths to the root meet is the lowest common ancestor. Many questions about it call for jumps that double.
thinking:
  limits: >-
    100,000 recipes and 100,000 questions. The chain back to the first recipe can be 100,000 long. Walking it for every question takes 10 billion steps, so each question may cost about `log n`.
  slow: >-
    Walk back from both recipes until they meet. For one question that is fine. For many questions, you walk the same long chains over and over.
  pattern: >-
    Many small equal steps can be replaced by a few large ones. Any number is a sum of powers of two, so prepare only the jumps of length 1, 2, 4 and so on. A jump of 8 is two jumps of 4, and the table fills itself.
  build: >-
    Lift the deeper recipe until both are at the same level. If they are equal, that is the answer. If not, go from the largest jump to the smallest, and jump with both whenever they land on different recipes. At the end both are directly below the answer.
  corners: >-
    One of the two recipes can itself be the answer. The jumps must go from large to small, since each one is used at most once. Jumping past the first recipe should stay on it.
complexity:
  time: O((n + q) log n)
  space: O(n log n)
  why: The table has 17 jumps for each recipe, and each question uses every jump at most twice.
practice:
  name: Company Queries II
  url: https://cses.fi/problemset/task/1688
bug:
  hints:
    - In the samples, the two recipes meet after at most two steps. Try two long branches.
    - You are 3 steps below the meeting point. Which jumps do you need, and in which order do you find them?
  broken: for (let level = 0; level < jumps.length; level++) {
  fixed: for (let level = jumps.length - 1; level >= 0; level--) {
  why: With small jumps first, a later jump may overshoot, and there is no smaller one left to close the gap. From large to small, each jump covers as much as it can, and the rest is always smaller.
---
A family has `n` recipes for the same soup. Recipe `1` is the oldest. Every other recipe was made by changing one older recipe.

A recipe **comes from** itself, from the recipe it was changed from, from the one before that, and so on. For two recipes, find the newest one that both come from.

## Input

The first line has `n` and `q`. The second line has `n - 1` numbers: for each recipe from `2` to `n`, the recipe it was changed from. Each of the next `q` lines has two recipes `a` and `b`.

## Output

Print one line for each question, the newest recipe that both come from.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ q ≤ 100,000`
- A recipe is always changed from one with a lower number
