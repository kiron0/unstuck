---
title: Only square handfuls
level: medium
topic: games
added: 2027-01-02T02:14:00+06:00
summary: Two players take 1, 4, 9, 16 or another square number of nuts. What is the smallest first move that wins?
time: 1
memory: 256
samples: 2
notes:
  - With 1, 3 or 4 nuts, one move wins. From 3 nuts, take 1, and then 2 nuts are left, which is lost for the other player. With 2 nuts, you can only take 1, and then the other player takes the last one. With 5 nuts, you leave 4 or 1, and both are won for the other player.
  - From 8 nuts, take 1. Then 7 nuts are left, and every move from there leads to a pile that wins.
hints:
  - Begin with the smallest piles. With 0 nuts, the player to move has lost. Which piles can reach 0 with one move?
  - A pile is won if at least one move leads to a lost pile. So go from small to large. Where do you spend most of the time?
  - There are only few lost piles. Each time you find one, mark all larger piles that can reach it with one move. Then a pile without a mark is lost.
quiz:
  options: [dynamic-programming, number-theory, greedy]
  tell: >-
    Two players move in turn, and the last move wins. Each position is won or lost, and this follows from the smaller positions.
thinking:
  limits: >-
    A pile can have 300,000 nuts, so there are up to 547 moves for each pile. Checking every move for every pile takes about 110,000,000 steps. This is possible in fast languages, but there is a better way.
  slow: >-
    For a pile, try all moves, and ask for each smaller pile if the other player wins there. Without a memory, this is far too slow.
  pattern: >-
    Only lost piles matter, because a winning move must lead to one. And lost piles are rare. So let each lost pile tell the larger ones.
  build: >-
    Keep an array with a winning move for each pile, and 0 if none is known. Go through the piles from 0 to the largest one. If the array has 0 for a pile, this pile is lost. Then go through all square numbers, and for each one, write it at the place pile + square. A later lost pile may overwrite it. That is right, because it is nearer, so the move is smaller. In the end, the array answers every question.
  corners: >-
    A pile of 1 is won by taking it all. Several moves can win, and the smallest one must be printed. The same array answers all questions, so build it only once, up to the largest pile.
complexity:
  time: O(l × √m)
  space: O(m)
  why: Here m is the largest pile, and l is the number of lost piles up to m. For each of them, all square numbers up to m are used.
method:
  name: Push from the lost positions
  spot:
    - Two players take turns on one pile
    - The moves are always the same
    - Many piles are asked
  steps:
    - Go from small to large.
    - A position without a mark is lost.
    - From each lost position, mark all that can reach it.
    - Read the answers from the array.
  why: >-
    When we get to a pile, all smaller piles are finished. Every lost pile among them has marked all piles that can reach it with one move. So the pile has a mark exactly if some move leads to a lost pile, and then the player wins with this move. Without a mark, each move leads to a pile that is won for the other player, so the pile is lost. The marks for one pile come from lost piles in growing order. The last one comes from the largest lost pile in reach, and this belongs to the smallest move.
ways:
  - name: Try all moves with a memory
    time: O(m × √m)
    note: For each pile, look at all moves and stop at the first lost pile. This is fine in fast languages.
  - name: Push from lost piles
    time: O(l × √m)
    note: Up to 300,000 nuts, there are only about 6,000 lost piles, so this is many times faster.
tips:
  - In games, look at the positions that lose. There are often few of them, and everything else follows.
  - You can pull answers from smaller positions or push them to larger ones. Choose the direction with less work.
  - For many questions about the same game, build one table up to the largest one.
twists:
  - change: The player who takes the last nut loses.
    then: Now 0 nuts is a won position for the player to move. Everything else stays the same.
  - change: There are several piles, and you take from one of them.
    then: Won or lost is not enough. Compute a Grundy number for each pile, and join them with XOR.
  - change: Only 1, 4 and 9 are allowed.
    then: With few moves, the won and lost piles repeat after a while. Find the period and use it for gigantic piles.
practice:
  name: Stone Game IV
  url: https://leetcode.com/problems/stone-game-iv/
bug:
  hints:
    - In the samples, no pile has more than one winning move.
    - Try a pile with 6 nuts. Which two moves win, and which one should be printed?
  broken: 'moves[pile + root * root] = Math.max(moves[pile + root * root], root * root)'
  fixed: 'moves[pile + root * root] = root * root'
  why: If a pile can reach several lost piles, the nearest one gives the smallest move. The broken line keeps the largest move.
---
Two players share a pile of nuts. They take turns. In each turn, a player takes a square number of nuts, so `1`, `4`, `9`, `16` and so on. The player who takes the last nut wins.

Both players play as well as possible. For each of `q` piles, find out if the first player can win. If so, what is the smallest number of nuts for a first move that wins?

## Input

The first line has `q`. The second line has the `q` sizes of the piles.

## Output

Print `q` numbers in one line. For each pile, print the smallest first move that wins, or `0` if the first player loses.

## Limits

- `1 ≤ q ≤ 1,000`
- each pile has from `1` to `300,000` nuts
