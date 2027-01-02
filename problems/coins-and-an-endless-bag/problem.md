---
title: Coins and an endless bag
level: hard
topic: games
added: 2027-01-02T10:18:00+06:00
summary: Take coins from one square and change the piles on a path after it. Which first squares win?
time: 1
memory: 256
samples: 2
notes:
  - Start at the top left square and take its only coin. Then go to the right and take one coin from the second pile, so that it has the same size as the other pile of 2. Go down and take the last 3 coins. Now both piles that are left are equal. From any other first square, the top left coin stays, and the other player can win.
  - Whatever you do with one of the two piles, the other player can do the same with the other pile. So there is no winning first square.
hints:
  - Play with one row that has a single pile. Then play with two equal piles that are not on a common path. Who wins?
  - Look at the squares where the row and the column have the same sum. They form a slanted line. How many squares of such a line can one turn change?
  - Inside one line, a turn changes at most one pile. This is like the famous game with piles of stones. What should be true for each line after your turn?
quiz:
  options: [bits, greedy, dynamic-programming]
  tell: >-
    Two players take turns, and the player who cannot move loses. One pile out of a group changes in each turn, as in the game of Nim.
thinking:
  limits: >-
    There are up to 10,000 piles with up to 1,000,000 coins each, and a turn can also add coins. So nobody can list all positions. There must be a simple number for each position.
  slow: >-
    Go through all positions with very small piles, and mark the ones from which the player who moves must lose.
  pattern: >-
    A path to the right and down meets each slanted line at most once. So each line is a game of Nim, and one turn plays in many lines at once.
  build: >-
    For each slanted line, join all its piles with XOR. If all results are 0, no first move wins. Otherwise, look at the first line whose result x is not 0. A winning turn must begin in this line, and must make its result 0. So the chosen pile c has to become c XOR x, and this is only allowed if it is smaller than c. Count the piles in this line for which this is true. All later lines can be repaired on the way to the bottom right corner.
  corners: >-
    The turn has to begin in the first line that is not 0. If it began later, this line would stay as it is. If it began earlier, a line with 0 would be broken. If all piles are empty, there is no move at all. Empty piles can never be the start.
complexity:
  time: O(h × w)
  space: O(h + w)
  why: Each pile is read twice, once for the XOR and once for the count.
method:
  name: Make every line zero
  spot:
    - Two players, and the last move wins
    - One turn changes at most one pile in each group
    - Later groups can be changed freely
  steps:
    - Put the piles into groups.
    - Join each group with XOR.
    - Find the first group that is not 0.
    - Count the piles that can become small enough.
  why: >-
    Call a position good for the player who just moved if every line has the XOR 0. The empty board is such a position. From such a position, each turn makes one pile in its first line smaller and changes no other pile of this line, so the XOR of this line is not 0 any more. Now take a position where some line is not 0, and let x be the XOR of the first such line. Some pile c in it has the highest binary digit of x, so c XOR x is smaller than c. Take the difference away. Then walk to the bottom right corner. The walk meets each later line exactly once, and there you can set one pile to any size, so you can make each of these lines 0 too. So you can always give a good position to the other player. The game must end, because in the order of the squares row by row, the first pile that changes always gets smaller. So the player who can always do this makes the last move.
ways:
  - name: All positions
    time: far too much
    note: For boards with about 5 squares and at most 3 coins on each. Good for testing.
  - name: XOR for each line
    time: O(h × w)
    note: Two walks over the board are enough.
tips:
  - In a game, look for groups in which one turn can only change one thing.
  - A pile c can repair a group with the XOR x only if c XOR x is smaller than c.
  - If a turn can also add things, ask first why the game ends at all.
twists:
  - change: You want to know how many coins to take from the start square.
    then: Take c minus (c XOR x) coins.
  - change: Steps can only go to the right.
    then: Then each row is its own board with lines of one square. Each column of a row counts alone.
  - change: In step 1, a player can take at most 3 coins.
    then: Use the remainder of each pile when you divide it by 4, and do everything else in the same way.
practice:
  name: Nullify The Matrix
  url: https://codeforces.com/problemset/problem/1451/F
bug:
  hints:
    - In the samples, the first line that matters has only one pile, or there is no such line.
    - Try the rows "0 1" and "2 0". Can you win if you begin with the pile of 1?
  broken: 'if (coins > 0) starts++'
  fixed: 'if ((coins ^ sum) < coins) starts++'
  why: You have to make the chosen pile smaller. The broken line counts every pile that is not empty, also those that would have to grow.
---
Two players have a board with `h` rows and `w` columns. On each square, there is a pile of coins, and a pile can be empty. Next to the board, there is a bag with an endless number of coins.

In one turn, a player does this:

1. Choose a square with at least one coin, and put one or more coins from it into the bag.
2. Then walk on from this square, as far as you like, also not at all. Each step goes one square to the right or one square down.
3. On each square of this walk after the first one, you can add coins from the bag, take coins away, or leave the pile as it is.

If all piles are empty at the beginning of a turn, this player cannot move and loses.

You begin, and both players play as well as possible. How many squares can you choose in step 1 of your first turn so that you can still be sure to win?

## Input

The first line has `h` and `w`. Then `h` lines follow with `w` numbers each, the coins on the squares.

## Output

Print the number of squares. If you cannot win, print 0.

## Limits

- `1 ≤ h, w ≤ 100`
- each pile has from `0` to `1,000,000` coins
