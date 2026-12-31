---
title: A frog that jumps like a knight
level: medium
topic: dynamic-programming
added: 2026-12-31T22:22:00+06:00
summary: A frog jumps on a square pond like a knight in chess. In how many ways can it do k jumps without getting wet?
time: 3
memory: 256
samples: 2
notes:
  - From a corner of a pond with 3 by 3 leaves, there are always exactly 2 good jumps. So there are 2 × 2 ways.
  - From the middle of this pond, each jump ends in the water.
hints:
  - How many ways are there in total if you try all jumps? Are there really that many different situations?
  - After some jumps, the frog sits on one of the leaves. Does it matter for the future how it got there?
  - Keep a table with the number of ways to be on each leaf after some jumps. For each new jump, make a fresh table, and send the number of each leaf to all leaves that can be reached from there. After k rounds, add up the whole table.
quiz:
  options: [graphs, fast-powers, backtracking]
  tell: >-
    Many different ways lead to the same leaf after the same number of jumps. So you count ways for each leaf and each number of jumps, and do not follow single ways.
thinking:
  limits: >-
    With 500 jumps, there can be up to 8^500 ways, so you cannot follow them. But there are at most 1,600 leaves. For each jump, each leaf sends its number to at most 8 others, which makes 6,400,000 steps in total.
  slow: >-
    Try each jump from each leaf with a recursion. This works for about 8 jumps.
  pattern: >-
    The future depends only on the leaf and on the number of jumps that are left. All ways that are on the same leaf after the same number of jumps can be counted together.
  build: >-
    Start with a table that has 1 at the start leaf and 0 everywhere else. Repeat k times. Make a new table of zeros. For each leaf and each of the 8 jumps, check if the goal is on the pond. If so, add the number of the old leaf to the goal. Take the remainder at each addition. At the end, print the sum of all leaves.
  corners: >-
    With 0 jumps, there is exactly one way. On a very small pond, all numbers can become 0. The new table must be separate from the old one, or a frog would jump twice in one round.
complexity:
  time: O(k × n²)
  space: O(n²)
  why: Each round looks at n × n leaves with 8 jumps each. Only two tables are needed at the same time.
method:
  name: Count by place, step by step
  spot:
    - Walks with an exact number of steps
    - Only few places, but very many walks
    - The next step depends only on the place
  steps:
    - Give each place its number of ways.
    - Make a new table for each step.
    - Send each number to all next places.
    - Add up the places where a walk may end.
  why: >-
    Say that the table is right after some jumps, so each leaf has the number of dry ways that end there. Each dry way with one more jump is a dry way before, plus one jump to a leaf. The leaf before the last jump is known from the way, so it is counted once, at this leaf. The new number of a leaf is the sum of the old numbers of all leaves from which it can be reached. This is exactly what the round computes. At the start, there is one way with no jumps, and it is on the start leaf. So the table is right after each round, and the sum over all leaves counts all dry ways with k jumps.
ways:
  - name: Try all jumps
    time: O(8^k)
    note: Go on only while the frog is dry. Good for testing.
  - name: From the end
    time: O(k × n²)
    note: Let ways(leaf, left) be the number of ways to go on. This is the same table seen from the other side, and easy to write with stored results.
  - name: Powers of a table
    time: O(n^6 × log k)
    note: One row and one column for each leaf. This is only useful if k is gigantic and the pond is tiny.
  - name: Round by round
    time: O(k × n²)
    note: Two tables and four loops.
tips:
  - If the number of ways explodes, but the number of situations does not, count for each situation.
  - Take the remainder at each addition. Numbers above 9,000,000,000,000,000 are not exact in TypeScript.
  - A list of the 8 jumps is easier to read than 8 lines of code.
twists:
  - change: You want to know how likely it is that the frog stays dry if it jumps at random.
    then: Start with 1 and send an eighth of the number with each jump. Then add up the table.
  - change: The frog has to be back at the start after k jumps.
    then: Do not add up the table. Print only the number at the start leaf.
  - change: Some leaves have sunk.
    then: Skip them as goals, in the same way as the places outside of the pond.
practice:
  name: Knight Probability in Chessboard
  url: https://leetcode.com/problems/knight-probability-in-chessboard/
bug:
  hints:
    - In the samples, there are only a few jumps.
    - After 30 jumps, how large can the numbers in the table be? Can TypeScript store them without mistakes?
  broken: 'next[goal] += ways[leaf]'
  fixed: 'next[goal] = (next[goal] + ways[leaf]) % mod'
  why: Without the remainder, the numbers grow by up to a factor of 8 in each round. Soon they are too large to be stored exactly, and the last digits are wrong.
---
On a square pond, there are `n` rows with `n` lily leaves each. A frog sits on the leaf in row `r` and column `c`.

This frog jumps like a knight in chess. It goes two leaves in one direction and one leaf to the side. So there are eight kinds of jumps. If a jump leads out of the pond, the frog lands in the water.

The frog wants to do exactly `k` jumps and stay dry all the time. It may visit the same leaf more than once.

How many ways are there?

## Input

The first line has `n` and `k`. The second line has `r` and `c`.

## Output

Print the number of ways. It can be huge, so print its remainder when you divide it by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 40`
- `0 ≤ k ≤ 500`
- `1 ≤ r, c ≤ n`
