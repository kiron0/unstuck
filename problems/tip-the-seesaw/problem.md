---
title: Tip the seesaw
level: medium
topic: games
added: 2026-12-30T01:20:00+06:00
summary: Two players put stones on a seesaw, and whoever makes it tip wins. How many first stones win for sure?
time: 2
memory: 256
samples: 2
notes:
  - Start with the stone of weight 1. Whatever the other player does next, you can tip the seesaw after that. With 2 or 3, the other player wins at once.
  - All stones together weigh 6, so the seesaw never tips and nobody can win.
hints:
  - What do you have to know in the middle of a game? Is it enough to know the total weight on the seesaw?
  - You also need to know which stones are left. But if you know the stones that were used, you also know the weight. And you even know whose turn it is.
  - So a position is a set of used stones. A position is good for the player to move if one stone tips the seesaw, or if one stone leads to a position that is bad for the other player.
quiz:
  options: [geometry, linked-lists, prefix-sums]
  tell: >-
    Two players move in turns and both play perfectly. There are only a few things to take, so all sets of taken things can be listed.
thinking:
  limits: >-
    There are up to 18 stones. All orders of 18 stones are about 6 quadrillion, but there are only 262,144 sets.
  slow: >-
    Play every possible game to its end by recursion.
  pattern: >-
    The order in which the stones were put down does not matter for the rest of the game. So many different games lead to the same position, and each position has to be decided only once.
  build: >-
    Write a set as a number with one bit for each stone. Compute the weight of each set from a set with one stone less. Then go through the sets from the largest number to the smallest. Adding a stone makes the number larger, so all following positions are already decided. Mark a set as good if some free stone tips the seesaw, or leads to a set that is not good. At the end, count these stones for the empty set.
  corners: >-
    If all stones together are not heavier than the rock, nobody ever wins, so the answer is 0. Check this first, because the rule for good positions would find a winner anyway. Equal weights do not tip it. Two stones with the same weight are two different first moves.
complexity:
  time: O(2^m × m)
  space: O(2^m)
  why: Each set of stones is one position, and for each one you try at most m stones.
method:
  name: Positions as sets
  spot:
    - Two players take turns, and each thing can be used once
    - There are at most about 20 things
    - Only the set of used things matters, not their order
  steps:
    - Describe a position by the set of used things.
    - Decide who wins at the end of the game.
    - A position is good if some move wins or leads to a bad one.
    - Go backwards from full sets to the empty one.
  why: >-
    Go from the end of the game to its start. If a stone tips the seesaw now, the player to move wins. If not, each move gives the turn to the other player. If one of these positions is bad for the player who gets it, move there and win. If all of them are good for the other player, nothing helps, and the position is bad. All stones together are heavy enough, so each game ends with a winner, and each position is either good or bad.
ways:
  - name: Play all games
    time: O(m!)
    note: Good for checking with up to 9 stones.
  - name: Recursion with a memory
    time: O(2^m × m)
    note: Only visits positions that really come up, and stops as soon as a winning stone is found.
  - name: All sets, backwards
    time: O(2^m × m)
    note: No recursion, just one loop.
tips:
  - You do not have to save whose turn it is. It follows from the number of used stones, and the rule is the same for both players.
  - Try the heaviest stone first when you search by recursion. If any stone tips the seesaw, it is this one.
  - If the first stone alone tips it for all stones, the answer is simply m. This is a good test.
twists:
  - change: Whoever makes the seesaw tip loses.
    then: A stone that tips it is now a bad move. A position is good only if some stone leads to a bad one without tipping.
  - change: Each weight can be used as often as you like.
    then: Then only the total weight matters. Decide all weights up to the rock, one after another.
  - change: Both players have their own stones.
    then: A position needs two sets now. Up to about 10 stones for each player, this still works.
practice:
  name: Can I Win
  url: https://leetcode.com/problems/can-i-win/
bug:
  hints:
    - In the samples, the stones together are clearly lighter or clearly heavier than the rock.
    - All stones together weigh exactly as much as the rock. Does it ever tip?
  broken: 'if (together < rock) return 0'
  fixed: 'if (together <= rock) return 0'
  why: If the weights are equal, the seesaw does not tip. The broken line starts to look for a winner in a game that nobody can win.
---
A heavy rock lies on one side of a seesaw. Next to it, there are `m` stones, and you know the weight of each one.

Two players take turns. In each turn, a player puts one of the stones that are left on the empty side. As soon as all stones on that side together are heavier than the rock, the seesaw tips, and the player who put down the last stone wins. If all stones are used and it did not tip, nobody wins.

Both players know all weights and play perfectly. You begin. With how many of the stones can you start so that you win for sure?

## Input

The first line has `m` and the weight of the rock. The second line has the weights of the `m` stones.

## Output

Print the number of stones that are a winning first move.

## Limits

- `1 ≤ m ≤ 18`
- each stone weighs from `1` to `1,000,000,000`
- the rock weighs from `1` to `20,000,000,000`
