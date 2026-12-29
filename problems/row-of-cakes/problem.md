---
title: Row of cakes
level: medium
topic: games
added: 2026-12-29T01:18:00+06:00
summary: Two friends take cakes from the ends of a row, and both choose perfectly. Find what each of them gets.
time: 2
memory: 256
samples: 2
notes:
  - Ada takes the 4 on the right, although the 5 is larger. Now Ben can only choose between 5 and 2, and Ada gets the 9 in any case.
  - Ada takes the larger cake, and Ben gets the other one.
hints:
  - Taking the larger end can be a mistake, because it may open a huge cake for the other one. What do you need to know before you choose?
  - What is left is always one stretch of the row. For the player whose turn it is, the best result depends only on this stretch.
  - For each stretch, store by how much the player to move will win. After your move, the other one is the player to move, so subtract their lead from the cake you took.
quiz:
  options: [greedy, two-pointers, binary-search]
  tell: >-
    Two players take turns, both play perfectly, and what is left is always a stretch of the row. So work out the lead for short stretches first, and turn the sign with each move.
thinking:
  limits: >-
    3,000 cakes have about 4.5 million stretches. One small step for each stretch is fine. To follow every possible game is hopeless, because there are up to 2^2999 of them.
  slow: >-
    Try both ends, and let the other player try both ends of the rest. Many games lead to the same stretch, for example left then right and right then left, and each time you solve it again.
  pattern: >-
    Both players want the same thing, only for themselves. So you don't need two tables. Store the lead, which is the points of the player to move minus the points of the other one. When the turn changes, the lead changes its sign.
  build: >-
    A single cake gives a lead of its own value. For a longer stretch, the player takes the left cake and then loses the lead of the rest, or does the same on the right. The better one counts. At the end, you know the total and the lead of the first player, and these two numbers give both results.
  corners: >-
    The lead can be negative, so do not start with `0` as the smallest value. With one cake, the second player gets nothing. If you save memory with a single list, the order of the loop decides whether you read old or new values.
complexity:
  time: O(n²)
  space: O(n)
  why: Each stretch is solved once with one comparison, and one list is enough for all right ends.
method:
  name: Store the lead of the player to move
  spot:
    - Two players take turns and want the most points
    - Both see everything and play perfectly
    - What is left can be described with few numbers
  steps:
    - Describe what is left, for example with its two ends.
    - Store the lead of the player to move.
    - For each move, take its points minus the lead of what remains.
    - Keep the largest value, and solve the small cases first.
  why: >-
    After a move, the other player faces the rest with the same rules and also gets the best lead there. This lead counts against you, so points minus lead is exactly what the move is worth. The larger of the two is the best you can force. Small stretches are solved first, so every value you read is final.
ways:
  - name: Follow every game
    time: O(2^n)
    note: Up to about 25 cakes.
  - name: Always take the larger end
    time: O(n)
    note: Wrong. In the row 5 9 2 4, it gives Ada 9 in place of 13.
  - name: A table for all stretches
    time: O(n²)
    note: n² numbers. Needed if you also want to show the moves.
  - name: One list of leads
    time: O(n²)
    note: The same steps with n numbers of memory.
tips:
  - With the sum and the difference you have both results. Add them and halve for the first, and subtract for the second.
  - Do not write one rule for each player. One rule and a minus sign is shorter and safer.
  - Check a new game with a tiny program that tries everything.
twists:
  - change: A player may take one, two or three cakes from the left end only
    then: What is left is one number, so a list is enough. Compare three moves in place of two.
  - change: There is an even number of cakes, and you only ask who wins
    then: The first player never loses. They can take all cakes at odd places, or all at even places.
  - change: Ben always takes the larger end, and Ada knows it
    then: Ben has no choice any more. Store the best points for Ada, and let two moves pass in each step.
practice:
  name: Removal Game
  url: https://cses.fi/problemset/task/1097
bug:
  hints:
    - The list has the leads of all stretches that end one cake earlier. Some of them get replaced in this round.
    - For the lead of the rest without the left cake, do you need the old or the new value?
  broken: for (let from = 0; from < to; from++) {
  fixed: for (let from = to - 1; from >= 0; from--) {
  why: The stretch without the left cake must already include the new right end. The broken line goes from left to right and reads the value of the round before, in which that end is missing.
---
A row of `n` cakes stands on a table, and each cake has a number of cherries. Ada and Ben take turns, and Ada goes first. In each turn, a player takes one cake from the left end or from the right end of the row.

Both want as many cherries as possible for themselves, and both always make the best choice. Find how many cherries each of them gets.

## Input

The first line has `n`. The second line has the number of cherries on each cake, from left to right.

## Output

Print two numbers: the cherries of Ada and the cherries of Ben.

## Limits

- `1 ≤ n ≤ 3,000`
- Every cake has between `1` and `1,000,000` cherries
