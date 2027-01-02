---
title: Never take one and never all
level: medium
topic: games
added: 2027-01-02T06:10:00+06:00
summary: Take a number of nuts that divides the pile, but not 1 and not all. Who wins with the best play?
time: 1
memory: 256
samples: 2
notes:
  - With 1 nut or with 5 nuts, there is no move at all. With 6 nuts, take 3. Then 3 nuts are left, and nobody can move any more. With 4 nuts, take 2, and the 2 nuts that are left do not allow a move.
  - From 9 nuts, the only move is to take 3. With the 6 nuts that are left, the second player takes 3 and wins. From 12 nuts, take 3, and 9 are left.
hints:
  - Find the winner for all piles up to about 20 by hand. What do you see for the odd piles?
  - From an odd pile, you can only take an odd number. What do you leave then? And what can the other player do with it, if this number has an odd divisor?
  - Only the piles 2, 4, 8, 16 and so on are still open. Every move except for one gives the other player a good pile. Which move is left, and where does it lead?
quiz:
  options: [number-theory, dynamic-programming, greedy]
  tell: >-
    Two players take turns with full information, and the one who cannot move loses. So each pile is won or lost, and small piles show the rule.
thinking:
  limits: >-
    A pile can have 1,000,000,000 nuts, and there are 10,000 piles. A table over all sizes is too large, so each pile needs a short rule.
  slow: >-
    Go through the sizes from small to large. A size is won if some move leads to a lost one.
  pattern: >-
    The table for small sizes has a clear rule. Odd sizes are lost, and even sizes are won, except for some powers of two.
  build: >-
    If the number is odd, the second player wins. If it is even and no power of two, the first player wins. If it is a power of two, count how often it can be halved. If this is an even number of times, the first player wins, and otherwise the second one.
  corners: >-
    With 1 nut or 2 nuts, there is no move, so the second player wins. The number 1 is odd, so it fits the rule. A prime number has no move either. It is odd, or it is 2.
complexity:
  time: O(t)
  space: O(1)
  why: Each pile needs a few simple steps.
method:
  name: Small table first, then prove the rule
  spot:
    - Two players take turns and the last move wins
    - The numbers are far too large for a table
    - Small cases show a pattern
  steps:
    - Compute the winner for small sizes.
    - Guess the rule.
    - Show that lost sizes only lead to won ones.
    - Show that each won size has a move to a lost one.
  why: >-
    Take an odd size n, and a divisor d that is allowed. Then d is odd, and n - d is even and a multiple of d. So it has an odd divisor above 1, and it is no power of two. Now take an even size that is no power of two. It has an odd divisor d above 1. Take d, and an odd size is left. So odd sizes only lead to even ones that are no powers of two, and from those, you can always go back to an odd size. This means that odd sizes are lost and the others are won. For a power of two, each move takes a smaller power of two. If it is not exactly half, the rest is even and no power of two, and the other player wins. So both players must take half each time, and only the number of halvings decides. The size 2 is lost, so 4 is won, 8 is lost, and so on.
ways:
  - name: Table over all sizes
    time: O(n × log(n))
    note: For each size, pass the result on to all sizes that can reach it. Good for testing and for finding the rule.
  - name: Rule with a loop for halving
    time: O(t × log(n))
    note: Halve the number until it is odd, and count the steps.
  - name: Rule with bits
    time: O(t)
    note: A power of two has one bit that is 1, and its place tells the number of halvings.
tips:
  - For a game with huge numbers, write a small table first and look for a rule.
  - Then prove the rule in two steps. Lost never leads to lost, and won always has a move to lost.
  - n & (n - 1) is 0 exactly for powers of two.
twists:
  - change: You can also take 1 nut.
    then: Then every even size is won and every odd one is lost, because an odd size always leads to an even one.
  - change: There are several piles, and you choose one for each move.
    then: Then won and lost is not enough. Compute a number for each pile and join them with XOR.
  - change: The player who cannot move wins.
    then: Make the small table again. The rule looks different.
practice:
  name: Deleting Divisors
  url: https://codeforces.com/problemset/problem/1537/D
bug:
  hints:
    - In the samples, the only powers of two are 1 and 4.
    - Play with 8 nuts. You can take 2 or 4. What does the other player do after each of these moves?
  broken: 'return (n & (n - 1)) !== 0 || n > 2'
  fixed: 'return (n & (n - 1)) !== 0 || Math.log2(n) % 2 === 0'
  why: Powers of two are won and lost in turn. The broken line says that all of them from 4 on are won.
---
Two players sit in front of a pile of nuts and take turns. In each move, a player takes some nuts away. This number must divide the number of nuts in the pile, but it must not be 1, and it must not be the whole pile.

For example, a player can take 2, 3, 4 or 6 nuts from a pile of 12 nuts.

A player who cannot move loses. Both players always make the best possible moves. Who wins?

You get `t` piles. Each of them is a game of its own.

## Input

The first line has `t`. The second line has `t` numbers, the sizes of the piles.

## Output

Print one line for each pile. Print `first` if the player who begins wins, and `second` if not.

## Limits

- `1 ≤ t ≤ 10,000`
- each pile has from `1` to `1,000,000,000` nuts
