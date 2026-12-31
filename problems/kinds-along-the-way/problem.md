---
title: Kinds along the way
level: hard
topic: trees
added: 2026-12-31T15:24:00+06:00
summary: Each place in a park has one kind of flower. How many different kinds do you see on the way between two places?
time: 4
memory: 256
samples: 2
notes:
  - From 4 to 5, you see the kinds 3, 2 and 1. From 5 to 6, you see 1, 2, 6, 2 and 4, so there are four different ones. From 1 to 4, you see 6, 2 and 3.
  - All three places have the same kind.
hints:
  - Forget the tree for a moment. How would you count different values in many stretches of a plain row, if all questions are known in advance?
  - Keep a stretch and a count for each kind, and move the ends of the stretch from question to question. In a good order, the ends do not move far. Now, how can a way in a tree become a stretch of a row?
  - Walk around the tree, and write down each place when you enter it and again when you leave it. Between the right two marks, each place on the way appears once, and each place beside the way appears twice or never. So a second visit takes a place out again.
quiz:
  options: [segment-trees, prefix-sums, union-find]
  tell: >-
    The number of different kinds of two parts does not give you the number for both together. So single places have to come and go, in an order of the questions that keeps the moves short.
thinking:
  limits: >-
    There are up to 30,000 places and 30,000 questions. A way can have 30,000 places, so walking each one takes up to 900,000,000 steps with a set, which is too slow. Moving the ends of a stretch in a good order takes about 20,000,000 simple steps.
  slow: >-
    For each question, climb from both ends until they meet, and put the kinds in a set. This is fine if the tree is flat, but not if it is one long line.
  pattern: >-
    Two old ideas fit together here. A walk around the tree turns a way into a stretch of a row, where places beside the way cancel out. And questions about stretches can be sorted by blocks, so that the total movement is small.
  build: >-
    Write the walk with an entry mark and an exit mark for each place. For a question, let a be the place that is entered first, and let top be the place where the way turns. If top is a, the stretch goes from the entry of a to the entry of b. Otherwise it goes from the exit of a to the entry of b, and top is missing in it. Sort the questions by the block of their start and then by their end. Move the two ends, and switch each place in or out when you pass one of its marks. The number of kinds with a count above 0 is the answer, plus 1 if top is missing and its kind is not there yet.
  corners: >-
    If top is missing, its kind may still be there from another place, so check the count before you add 1. If both ends are the same place, the answer is 1. A tree can be one long line, so do not use recursion for the walk. Move the ends outwards before you move them inwards.
complexity:
  time: O((n + q) × √q + q log n)
  space: O(n log n)
  why: Inside a block, the start moves by at most the size of the block for each question, and the end moves over the whole row once for each block. The rest is for finding the turning places.
method:
  name: Walk around the tree, questions in blocks
  spot:
    - Questions about whole ways in a tree
    - Results of two parts cannot be joined
    - All questions are known in advance
  steps:
    - Write each place at its entry and its exit.
    - Turn each way into a stretch.
    - Sort the questions by blocks.
    - Switch places in and out while the ends move.
    - Add the turning place if it is missing.
  why: >-
    Take a way from a to b, with a entered first. Between the exit of a and the entry of b, the walk goes up from a to the turning place and down to b. A place above a, but below the turning place, is left in this time, and it was entered before, so it has one mark. A place on the way down to b is entered but not left yet, so it has one mark too. Any other place that is entered in this time is also left in it, so it has two marks and cancels. The turning place was entered before and is left after, so it has none. If a itself is the turning place, the same holds from its entry on, and a has one mark. So exactly the places on the way are switched in, apart from the turning place in the first case.
ways:
  - name: Climb and collect
    time: O(n × q)
    note: A set for each question. Good for testing.
  - name: Questions in blocks on the walk
    time: O((n + q) × √q)
    note: Works for everything where one item can be added or removed quickly.
  - name: Bit sets for some places
    time: O(n × q / 64 + n × √n)
    note: Keep the kinds on the way from every hundredth place to its upper neighbours as bits, and join them. This even works if the questions are not known in advance.
tips:
  - First solve the problem on a plain row. Then ask how the tree can be written as a row.
  - One function that switches a place in or out is enough. It is called in all four directions of movement.
  - For every second block, sort the ends in the other direction. Then the end does not have to jump back, and the program gets nearly twice as fast.
twists:
  - change: The questions are about branches and not about ways.
    then: A branch is a plain stretch of the walk with one mark for each place, so nothing cancels and no turning place is missing.
  - change: You want the kind that you see most often on the way.
    then: Also count how many kinds have each count. Adding is easy, and when you remove, the largest count can go down by at most 1.
  - change: The kinds change between the questions.
    then: Add the time as a third direction in which you move, with larger blocks. This needs about n to the power of 5/3 steps.
practice:
  name: Count on a tree II
  url: https://www.spoj.com/problems/COT2/
bug:
  hints:
    - In the samples, the flower at the place where the way turns is not anywhere else on the way.
    - Two neighbours of a place have the kinds 1 and 2, and the place itself has the kind 1. How many kinds are on the way from one neighbour to the other?
  broken: 'if (top > 0) seen++'
  fixed: 'if (top > 0 && counts[kinds[top - 1]] === 0) seen++'
  why: The turning place is missing in the stretch, so it has to be added. But if its kind is already there from another place on the way, the number of kinds does not grow.
---
A park has `n` places. They are joined by `n - 1` paths, so that there is exactly one way from each place to every other one without walking anywhere twice. At each place, one kind of flower grows.

Visitors ask `q` questions. Each one wants to walk from a place `a` to a place `b`. How many different kinds of flowers are at the places on this way? The places `a` and `b` count too.

## Input

The first line has `n` and `q`. The second line has `n` numbers, the kinds of flowers at the places from `1` to `n`. Each of the next `n - 1` lines has two places that are joined by a path. Each of the next `q` lines has `a` and `b` for one question.

## Output

For each question, print the number of different kinds on its own line.

## Limits

- `1 ≤ n, q ≤ 30,000`
- each kind is a number from `1` to `n`
- `1 ≤ a, b ≤ n`
