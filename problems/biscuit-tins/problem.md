---
title: Biscuit tins
level: hard
topic: games
added: 2026-12-28T21:34:00+06:00
summary: Two players take biscuits from several tins. Count the first moves that win against a perfect opponent.
time: 2
memory: 256
samples: 2
notes:
  - From 5 biscuits, taking 2 leaves 3, and taking 1 leaves 4. The opponent loses from 3 but wins from 4.
  - Both tins are equal. Whatever you take, the opponent does the same in the other tin.
hints:
  - Start with one tin. From which numbers of biscuits does the player who moves lose?
  - With several tins, knowing who wins each one is not enough. Two tins can cancel each other out. What kind of number would describe a tin completely?
  - Give each tin the smallest number that none of its next positions has. A position loses exactly when the XOR of all these numbers is `0`. So count the moves that make it `0`.
quiz:
  options: [dynamic-programming, greedy, backtracking]
  tell: >-
    Two perfect players, and the last one who can move wins. The game splits into tins that do not touch each other, and each tin gets one number. These are the Grundy numbers.
thinking:
  limits: >-
    50,000 tins with up to 50,000 biscuits, and 20 allowed amounts. You can look at each tin size once with all amounts. You cannot look at combinations of tins.
  slow: >-
    Search the whole game and mark each position as won or lost. With one tin that is easy. With several tins, the number of positions multiplies, and even three large tins are too many.
  pattern: >-
    In a game of parts, each move changes one part only. Such parts behave like piles in the game of Nim: each part is worth some pile size, and equal piles cancel. The size is the smallest number you cannot reach in one move.
  build: >-
    Compute the number of each tin size from small to large. Collect the numbers of all sizes you can reach, and take the smallest one that is missing. XOR the numbers of all tins. A move wins if the new number of its tin equals the XOR of all other tins.
  corners: >-
    An empty tin has the number `0`, and so has every tin from which no move is possible. Count moves, so two different amounts in the same tin are two moves. If the XOR is `0` at the start, no first move wins.
complexity:
  time: O((s + t) × k)
  space: O(s)
  why: Each of the s sizes and each of the t tins looks at all k amounts once.
method:
  name: One number for each part of a game
  spot:
    - Two perfect players, and the last one who can move wins
    - Every move changes only one of several separate parts
    - Both players have the same moves
  steps:
    - Give a position without moves the number `0`.
    - For every other position, collect the numbers of all positions that one move can reach. Its own number is the smallest one that is missing.
    - XOR the numbers of all parts. You lose exactly when the result is `0`.
    - A move wins when it brings the XOR to `0`. So the new number of that part must be the XOR of all the others.
  why: >-
    If the XOR is `0`, every move breaks it, because no move can keep the number of a part. If the XOR is not `0`, some part has its highest bit. The number you need there is smaller than the old one, and every smaller number can be reached. So a player who gets a `0` can never escape.
ways:
  - name: Search all positions of the whole game
    time: exponential
    note: Three tins with 50 biscuits already have over 100,000 positions.
  - name: Win or lose for each tin
    time: O(s × k)
    note: Correct for a single tin only.
  - name: One number for each tin
    time: O((s + t) × k)
    note: Handles any number of tins.
tips:
  - Print the numbers of the first 30 sizes. Often they repeat, and then you can handle sizes of any height.
  - The number of a position is at most the number of its moves. With 20 amounts it stays at or below 20, so one integer can hold the whole set of reached numbers.
  - Test the winning moves of tiny games against a full search. A mistake in the XOR step is easy to miss by eye.
twists:
  - change: A move splits a tin into two
    then: The new position has two parts, so its number is the XOR of both. The rest stays the same.
  - change: The player who takes the last biscuit loses
    then: These numbers no longer decide the game by themselves. Go back to a search, or look for a proof first.
  - change: Tins hold a billion biscuits
    then: Compute the numbers for small sizes, find the length after which they repeat, and use the remainder.
practice:
  name: Stones
  url: https://atcoder.jp/contests/dp/tasks/dp_k
bug:
  hints:
    - The samples have one tin, or two equal ones. Try two different tins that both win on their own.
    - A winning tin is not just a winning tin. Are all of them worth the same?
  broken: 'grundy.push(reached & 1 ? 1 : 0)'
  fixed: grundy.push(31 - Math.clz32(~reached & (reached + 1)))
  why: The broken line only stores whether a tin is won or lost. That is enough for a single tin, but winning tins can be worth 1, 2, 3 or more, and only equal ones cancel.
---
Two players sit in front of `t` tins of biscuits and take turns. In each turn, a player chooses one tin and takes biscuits from it. The number of biscuits must be one of `k` allowed amounts. A player who cannot take anything loses.

You move first, and both players play perfectly. Count the first moves that let you win. Two moves are different when they use different tins or different amounts.

## Input

The first line has `t` and `k`. The second line has the `k` allowed amounts, all different. The third line has the number of biscuits in each tin.

## Output

Print the number of winning first moves, or `0` if you cannot win.

## Limits

- `1 ≤ t ≤ 50,000`
- `1 ≤ k ≤ 20`
- Every amount and every tin is between `1` and `50,000`
