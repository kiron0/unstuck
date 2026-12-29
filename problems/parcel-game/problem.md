---
title: Parcel game
level: medium
topic: fast-powers
added: 2026-12-29T00:21:00+06:00
summary: Everyone always passes a parcel to the same friend. Find out who holds it after a billion passes.
time: 2
memory: 256
samples: 2
notes:
  - The parcel of player 1 goes to 2, 3 and 4. Player 5 passes every parcel to themselves.
  - Player 2 passes to 1, then it comes back to 2, and after the third pass it is with 1.
hints:
  - For one parcel and a few passes, just follow it. What makes this too slow?
  - Suppose you know where every parcel is after 4 passes. How do you get to 8 passes with a single step for each player?
  - Double the jumps - 1, 2, 4, 8 passes and so on. Every number of passes is a sum of such jumps, one for each binary digit that is `1`.
quiz:
  options: [linked-lists, graphs, shortest-paths]
  tell: >-
    The same step is repeated a huge number of times. Two jumps of the same length make one jump of double length, so about 30 rounds reach a billion.
thinking:
  limits: >-
    100,000 players, 100,000 questions, and up to a billion passes each. Following one parcel for a billion passes takes many seconds. A billion has only 30 binary digits.
  slow: >-
    Follow every parcel pass by pass. Many parcels take the same way again and again, and in the end they all go around in circles.
  pattern: >-
    After one pass, player `i` knows where the parcel goes. After two passes, it is where that friend sends it. So the table for 2 passes comes from the table for 1 pass, the table for 4 from the table for 2, and so on. This is how fast powers work, only with a table of friends in place of a number.
  build: >-
    Start with `jump` as the list of friends. Go through the binary digits of `k` from the lowest one. If the digit is `1`, move the parcel along `jump`. Then double the jump: `jump[i]` becomes `jump[jump[i]]`. Do this for all questions together, so you need only one table at a time.
  corners: >-
    With `k = 0`, the parcel stays. When you double the jump, read from the old table only. If you change it while you read it, some players jump too far. A player may pass to themselves.
complexity:
  time: O((n + q) log k)
  space: O(n + q)
  why: About 30 rounds, and each one looks at every player and every question once.
method:
  name: Double the jump
  spot:
    - The same step is repeated very often
    - The next place depends only on the current place
    - The number of steps is far too large for a loop
  steps:
    - Make a table with the target of one step for each place.
    - Go through the binary digits of the number of steps.
    - If the digit is `1`, move along the current table.
    - Build the table for the double jump out of the old one.
  why: >-
    After `b` rounds, the table holds the target after `2^b` steps, because two jumps of half the length follow each other. Every number is a sum of different powers of two, so the chosen jumps add up to exactly `k` steps. Their order does not matter, since all of them repeat the same step.
ways:
  - name: Follow the parcel
    time: O(q × k)
    note: Only for a few passes.
  - name: Find the circle
    time: O(n + q)
    note: Fast, but you have to handle the way into the circle and its length.
  - name: Double the jump
    time: O((n + q) log k)
    note: No special cases. Also works for sums or largest values along the way.
tips:
  - Handle all questions in the same rounds. Then you keep one table and not thirty.
  - Keep all thirty tables only when the questions arrive one by one.
  - Check that the highest digit fits. For `k` up to a billion you need 30 rounds.
twists:
  - change: Each pass costs something, and you want the total cost
    then: Store the cost of each jump next to its target, and add up when you double.
  - change: After how many passes do two parcels meet?
    then: On a tree, jump with the largest steps first, as long as the places differ.
  - change: Several friends are possible, and you count the ways
    then: Use a matrix in place of the table, and multiply it with itself.
practice:
  name: Planets Queries I
  url: https://cses.fi/problemset/task/1750
bug:
  hints:
    - Follow the code with three players in a circle and two passes.
    - While the new table is being built, which values does the code read?
  broken: for (let i = 1; i <= n; i++) jump[i] = jump[jump[i]]
  fixed: jump = jump.map((middle) => jump[middle])
  why: The broken line changes the table while it reads it. If a friend has a smaller number, that entry is already doubled, and the jump gets too long.
---
`n` players sit in a room. Each player has one friend, and always passes a parcel to this friend. Some players are their own friend and keep what they get.

You get `q` questions. In each one, player `x` starts with a parcel, and it is passed `k` times. Who holds it at the end?

## Input

The first line has `n` and `q`. The second line has `n` numbers, the friend of each player. Each of the next `q` lines has `x` and `k`.

## Output

Print one line for each question, the player who holds the parcel at the end.

## Limits

- `1 ≤ n, q ≤ 100,000`
- `0 ≤ k ≤ 1,000,000,000`
