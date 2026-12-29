---
title: Barrels on the stairs
level: hard
topic: games
added: 2026-12-29T13:17:00+06:00
summary: Two players roll barrels down the stairs, one step at a time. How many first moves win for sure?
time: 2
memory: 256
samples: 2
notes:
  - The first player rolls one barrel from step 1 to the ground. Then steps 1 and 3 have two barrels each. No other first move wins.
  - Whatever the first player rolls down from step 2, the second player rolls the same barrels on to the ground.
hints:
  - Think of stairs where only step 2 has barrels. Who wins? What does the second player do after each move?
  - Barrels on steps 2, 4, 6 and so on do not help anybody. If a player rolls some of them down, the other one rolls the same barrels one step further. So only the steps 1, 3, 5 and so on count.
  - On these steps, the game is like taking stones from piles. The player who moves loses exactly when the XOR of these piles is 0. So count all moves that make it 0. A move can make such a pile smaller, but also larger.
quiz:
  options: [greedy, stacks, binary-search]
  tell: >-
    Two perfect players, no luck, and the last one who can move wins. You need to know which positions are lost.
thinking:
  limits: >-
    There are up to 200,000 steps with up to a billion barrels each. So you can only look at each step a few times, and never at single barrels.
  slow: >-
    Search through all positions and mark them as won or lost. Even four steps with 20 barrels each have far too many.
  pattern: >-
    Look for moves that can be answered at once. A move from an even step can always be answered by rolling the same barrels on to the next even step or to the ground. So only the odd steps matter, and there a move takes barrels away, as in the game of Nim.
  build: >-
    XOR the barrels of all odd steps. If the result x is 0, no first move wins. Otherwise, each odd step should become its own number XOR x. If this is smaller, you must roll away the difference from this step, which is one winning move. If it is larger, the difference must come from the step above. That is one winning move too, if there are enough barrels.
  corners: >-
    The ground counts as step 0, so barrels from step 1 leave the game. The highest odd step may have no step above it. A move from an even step can win as well, and it is easy to forget. The step above must have at least as many barrels as you need.
complexity:
  time: O(n)
  space: O(n)
  why: Each step is read once for the XOR and once for counting the moves.
method:
  name: Find the moves that can be undone
  spot:
    - A game with two perfect players and piles
    - Some moves can be answered so that nothing important has changed
    - Items move to a neighbour in place of leaving the game
  steps:
    - Find positions where the second player can copy or continue each move.
    - Leave out the parts of the game that such answers make useless.
    - Check that the rest is a known game, such as Nim.
    - Count the moves that bring the known game to a lost position.
  why: >-
    Call a position calm if the XOR of the odd steps is 0. From a calm position, each move changes exactly one odd step, so the position is not calm anymore. From any other position, there is a move back to a calm one. Take an odd step that has the highest digit of x. Its number XOR x is smaller, so roll the difference down. The game ends with all barrels on the ground, which is calm. So the player who always leaves a calm position makes the last move.
ways:
  - name: Search all positions
    time: exponential
    note: Good for checking up to about four steps with a few barrels.
  - name: XOR of the odd steps
    time: O(n)
    note: Short, once you have seen that the even steps can be ignored.
tips:
  - Write a small search for the first positions, and compare. Lost positions often show a pattern that you can prove afterwards.
  - Number the steps from the ground. Then the distance to the end of the game decides, and not the place in the input.
  - To win, you need only one move. To count all of them, go through both kinds of moves.
twists:
  - change: A barrel can also be rolled up by one step, but only a limited number of times in the whole game.
    then: Nothing changes. The other player rolls it back at once.
  - change: In each move, only one barrel is rolled, by one, two or three steps.
    then: Each barrel is now a small game of its own. Its Grundy number is its step modulo 4.
  - change: The player who makes the last move loses.
    then: The rule changes only near the end, when all important piles are small. Study the game of Nim with this rule first.
practice:
  name: Stair Game
  url: https://cses.fi/problemset/task/1099
bug:
  hints:
    - In the samples, no move from an even step wins, and none of them comes close.
    - An odd step needs more barrels. Does the step above always have enough of them?
  broken: 'const enough = above > 0'
  fixed: 'const enough = wanted - barrels <= above'
  why: The broken line only asks if there are any barrels on the step above. But all barrels that are missing must come from there in this one move.
---
A staircase has `n` steps, numbered from `1` at the bottom to `n` at the top. Below step `1` is the ground. There are some barrels on each step.

Two players take turns. In a move, a player chooses a step and rolls one or more barrels from it to the step just below. All of them are rolled together, and they stop there. Barrels from step `1` roll to the ground and stay there. The player who cannot move anymore loses.

Both players are perfect. How many different first moves let the first player win for sure? Two moves are different if they use another step or another number of barrels.

## Input

The first line has `n`. The second line has `n` numbers, the barrels on step `1`, step `2` and so on.

## Output

Print the number of winning first moves. If the first player cannot win, print `0`.

## Limits

- `1 ≤ n ≤ 200,000`
- each step has from `0` to `1,000,000,000` barrels
