---
title: One, two or a long jump
level: medium
topic: games
added: 2027-01-02T16:16:00+06:00
summary: Two players move a wooden frog by 1, 2 or k stones. Which first jump is sure to win?
time: 1
memory: 256
samples: 2
notes:
  - In the first game, jump 1 leaves 3 stones, and this is lost for the other player. In the second game, you cannot win. In the third game, the long jump goes directly to the pond.
  - With 5 stones, a jump of 2 leaves 3 stones. With 4 stones, a jump of 1 leaves 3 stones. The long jump is not needed in these games.
hints:
  - Forget the long jump at first. With 1 and 2 alone, which numbers of stones are lost for the player who must move?
  - Now look at the long jump again. Write down the lost numbers for k = 4, 5 and 6. When does the long jump change anything?
  - If k is a multiple of 3, the pattern is new. After how many stones does it begin again?
quiz:
  options: [number-theory, dynamic-programming, greedy]
  tell: >-
    Two players move in turn, and who cannot move loses. Each position is either won or lost, and a small table shows a pattern.
thinking:
  limits: >-
    There can be 1,000,000,000 stones and 100,000 games. So no table over all stones is possible. The answer must come from a formula.
  slow: >-
    Go from 0 stones upwards. A number is lost if each allowed jump leads to a won number. Otherwise, take the smallest jump to a lost number.
  pattern: >-
    Small tables show that the lost numbers come at equal distances, in blocks. So only the place inside of the block is important.
  build: >-
    Without the long jump, exactly the multiples of 3 are lost. If k is not a multiple of 3, the long jump never leads from one multiple of 3 to another one, so nothing changes. If k is a multiple of 3, the number k itself becomes won, because one jump goes to 0. After this, the pattern begins again at k + 1. So take the remainder of n divided by k + 1. If this remainder is k, the answer is the long jump. In all other cases, take the remainder of this number divided by 3. This is 0 for a lost game, and otherwise it is the winning jump.
  corners: >-
    If the frog has fewer than k stones to go, the long jump is not allowed. If the remainder is k, neither 1 nor 2 wins, and only the long jump does. If k is not a multiple of 3, do not use the blocks of k + 1 stones.
complexity:
  time: O(t)
  space: O(t)
  why: Each game needs at most two divisions.
method:
  name: Small table, pattern, proof
  spot:
    - Two players and very few kinds of moves
    - Numbers are far too large for a table
    - Many games with other numbers
  steps:
    - Fill a small table by hand or by code.
    - Look for the distance between lost numbers.
    - Find out when a special move breaks it.
    - Prove it for one whole block.
  why: >-
    First let k be no multiple of 3. From a multiple of 3, each jump of 1, 2 or k leads to a number that is no multiple of 3. From any other number, a jump of 1 or 2 leads to a multiple of 3. And 0 is lost. So the multiples of 3 are exactly the lost numbers. Now let k be a multiple of 3, and let m be the remainder of n divided by k + 1. The claim is that n is lost exactly if m is a multiple of 3 and not k. From m = k, the long jump leads to m = 0, which is lost. From m with remainder 1 or 2 after dividing by 3, a jump of 1 or 2 leads to a lost number. Now take a lost m. The jumps of 1 and 2 lead to numbers that are no multiples of 3. From m = 0, they lead to k and k - 1, which are both won. The long jump lowers n by k, and this changes m to m + 1, which is no multiple of 3. So each jump from a lost number leads to a won one. This proves the claim, and it also shows which jump is the smallest one that wins.
ways:
  - name: A table over all stones
    time: O(n)
    note: Good for testing and for finding the pattern.
  - name: The formula
    time: O(1) for each game
    note: Only a few divisions.
tips:
  - Print a small table for several values of k. The eye finds the pattern faster than the head.
  - Ask first what happens without the special move, and then what the special move changes.
  - A move by k in a pattern of length k + 1 is the same as a step of 1 in the other direction.
twists:
  - change: The player who reaches the pond loses.
    then: Then 1 stone is a lost number and 0 is a won one. Make a new table, and look for the pattern again.
  - change: There are many frogs, and a turn moves one of them.
    then: Won and lost are not enough any more. Each frog needs a Grundy value, and they are joined with XOR.
  - change: There are two kinds of long jumps.
    then: The pattern still repeats after some time, but it is harder to guess. Compute a table until a block of the size of the longest jump comes again.
practice:
  name: 1-2-K Game
  url: https://codeforces.com/problemset/problem/1194/D
bug:
  hints:
    - In the samples, the long jump wins only if it goes directly to the pond.
    - Take 7 stones and k = 3. After a long jump, 4 stones are left. And what happens after a jump of 1 or 2?
  broken: 'if (k % 3 === 0 && stones === k) return k'
  fixed: 'if (k % 3 === 0 && rest === k) return k'
  why: The long jump is also needed in later blocks, each time the remainder is k. The broken line finds only the first of these numbers.
---
A wooden frog sits on a row of stones that leads to a pond. It has `n` stones to go until the pond.

Two players move the same frog in turn. In each turn, a player moves it `1`, `2` or `k` stones forward. It must not go farther than the pond. If the frog is in the pond, the next player cannot move and loses the game.

You begin. Which first move makes sure that you can win, whatever the other player does? If there is more than one, take the shortest move. If there is none, the answer is 0.

There are `t` games, each with its own numbers.

## Input

The first line has `t`. Then `t` lines follow with `n` and `k`.

## Output

Print one line for each game with the shortest winning move, or 0.

## Limits

- `1 ≤ t ≤ 100,000`
- `1 ≤ n ≤ 1,000,000,000`
- `3 ≤ k ≤ 1,000,000,000`
