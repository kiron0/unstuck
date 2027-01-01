---
title: Piles that never split evenly
level: hard
topic: games
added: 2027-01-01T10:22:00+06:00
summary: Two players split piles into two parts of different sizes. How many first moves lead to a sure win?
time: 3
memory: 256
samples: 2
notes:
  - The pile of 9 can be split into 2 + 7 or into 3 + 6, and both win. The splits 1 + 8 and 4 + 5 do not.
  - Only the pile of 5 can be split. After 1 + 4, the other player makes 1 + 3 from the 4, and you make 1 + 2 from the 3. Then only piles of 1 and 2 are left, and you have won.
hints:
  - After a split, there are two piles that do not touch each other any more. How can you judge many separate piles together?
  - Give each pile a number as in the game of Nim. The value of several piles is the XOR of their values, and 0 means that the player to move loses. What is the value of a pile that is split into a and b?
  - It is the XOR of the values of a and b. So the value of a pile is the smallest number that none of its splits has. Fill a table from small to large sizes, and then count the splits that bring the whole game to 0.
quiz:
  options: [dynamic-programming, greedy, bits]
  tell: >-
    Two players move in turn, the last move wins, and the game falls into separate parts. Then each part gets a value, and the values are joined with XOR.
thinking:
  limits: >-
    There are up to 100,000 piles, but no pile is larger than 3,000. A table for all sizes needs about 2,250,000 splits. So the sizes are the key, and equal piles need to be looked at only once.
  slow: >-
    Play all games to the end and remember for each set of piles who wins. The number of possible sets grows extremely fast.
  pattern: >-
    A split turns one pile into two, and after that they are separate games. In such games, every position behaves like a Nim pile of some size. This size is the smallest number that you cannot reach with one move.
  build: >-
    The piles 1 and 2 have the value 0, because they cannot be split. For each larger size, go through all splits with a smaller than b, and mark the XOR of their values. The smallest number without a mark is the value of this size. Then join the values of all piles into a total. For each pile, a winning split must have the value total XOR value of this pile, because then the new total is 0. Count such splits once for each size, and multiply by the number of piles of this size.
  corners: >-
    If the total is 0, no first move wins, and the answer is 0. The same is true if no pile can be split at all. Two piles of the same size are different piles, so their moves count separately.
complexity:
  time: O(n + s²)
  space: O(n + s)
  why: Here, s is the largest pile. Each size looks at all its splits, once for its value and once for the counting.
method:
  name: A value for each part, joined with XOR
  spot:
    - Two players, and the last move wins
    - A move can cut one part into several parts
    - The parts do not influence each other
  steps:
    - Give the value 0 to everything without a move.
    - For each move, join the values of the new parts with XOR.
    - Take the smallest number that no move reaches.
    - Join all starting parts, and look for moves to 0.
  why: >-
    Compare each pile with a Nim pile as high as its value. From a pile with the value v, a split can reach every value below v, because v is the smallest one that is missing. This is the same as taking something away in Nim. Some splits may reach a value above v. But the other player can bring it back to v at once, so this never helps. No split stays at v itself. So the whole game has the same winner as Nim, where the player to move loses exactly if the XOR of all piles is 0. A winning first move is then a move after which the XOR is 0. If the pile with the value v is split into parts with the value w, the new XOR is total XOR v XOR w. It is 0 exactly if w is total XOR v.
ways:
  - name: Play everything
    time: huge
    note: Remember the winner for each set of piles. Good for testing with a few small piles.
  - name: Table of values
    time: O(n + s²)
    note: The way described here.
  - name: Search for a pattern
    time: O(n)
    note: In this game, nobody knows of a short formula. But from about 1,300 on, the value 0 seems never to appear again, so large single piles are always won by the first player.
tips:
  - If a move cuts something into parts, join the values of the parts with XOR, never with plus.
  - Group equal piles. The work then depends on the sizes and not on the number of piles.
  - Check the first ten values by hand. They are 0, 0, 1, 0, 2, 1, 0, 2, 1, 0.
twists:
  - change: Equal parts are allowed too.
    then: Then the values become very simple. Each pile of an even size has the value 1, and each one of an odd size has the value 0.
  - change: A pile must be split into three parts.
    then: The value of a move is the XOR of three values. The table then needs more time, so the sizes have to be smaller.
  - change: The player who makes the last move loses.
    then: This is much harder, and the values alone do not answer it. Only small cases can be solved by playing everything.
practice:
  name: Grundy's Game
  url: https://cses.fi/problemset/task/2207
bug:
  hints:
    - In the samples, only one pile can be split.
    - Take two piles of 3. Who wins, and how many winning first moves does the code find?
  broken: 'const wanted = 0'
  fixed: 'const wanted = total ^ value[size]'
  why: The new parts do not have to be worth 0 on their own. They have to cancel out all the other piles, so that the whole game has the value 0.
---
Two friends play with piles of shells on the beach. In each turn, a player chooses one pile and splits it into two piles. Both new piles must have at least one shell, and they must have different sizes. So a pile of 5 can become 1 and 4 or 2 and 3, but a pile of 2 can never be split.

The friends take turns. Whoever cannot move any more loses.

You have the first turn, and both of you play as well as possible. How many different first moves are there after which you can surely win?

Two moves are different if they split different piles, even if these piles have the same size, or if the new piles have different sizes. But 1 and 4 is the same split as 4 and 1.

## Input

The first line has the number of piles `n`. The second line has `n` numbers, the sizes of the piles.

## Output

Print the number of winning first moves. If you cannot win, this is `0`.

## Limits

- `1 ≤ n ≤ 100,000`
- each pile has from `1` to `3,000` shells
