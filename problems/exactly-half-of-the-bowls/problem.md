---
title: Exactly half of the bowls
level: medium
topic: games
added: 2027-01-02T19:20:00+06:00
summary: In each turn, take cherries from exactly half of the bowls. Who wins, the first or the second player?
time: 1
memory: 256
samples: 2
notes:
  - Take 2 cherries from the bowl with 4 and 3 from the bowl with 5. Then three of the four bowls have 2 cherries, and this is lost for the other player.
  - Three of the four bowls have only 1 cherry. Whatever you do, the other player can win.
hints:
  - Begin with the smallest game, which has two bowls. When does the first player win?
  - When does the game end? Look at the bowls with the fewest cherries. What happens to them if they are in the chosen half?
  - Count how many bowls have the smallest number. What changes at this count if it is larger than half of the bowls, and what can you do if it is not?
quiz:
  options: [greedy, hashing, dynamic-programming]
  tell: >-
    Two players take turns, and who cannot move loses. You look for a property of lost positions that no move can keep.
thinking:
  limits: >-
    There are up to 200,000 bowls with up to 1,000,000,000 cherries. So no table of positions is possible, and there must be a simple property.
  slow: >-
    Compute for each position if it is won, from all positions that one turn can reach.
  pattern: >-
    Only the bowls with the smallest number matter. If there are too many of them, you are forced to touch at least one.
  build: >-
    Find the smallest number of cherries, and count the bowls that have it. If this count is at most half of the bowls, the first player wins. Otherwise, the second player wins.
  corners: >-
    If the count is exactly half, the first player still wins. If all bowls are equal, the second player wins. With two bowls, this is the well-known rule that two equal piles are lost.
complexity:
  time: O(n)
  space: O(1)
  why: One walk for the smallest number and its count.
method:
  name: A property that the loser cannot keep
  spot:
    - A turn must change a fixed number of piles
    - The game ends when too many piles are empty
    - There are far too many positions for a table
  steps:
    - Ask which positions have no move.
    - Find a property that includes all of them.
    - Show that each move from there breaks it.
    - Show that you can always restore it.
  why: >-
    Call a position bad if more than half of the bowls have the smallest number. First, a turn from a bad position never leads to a bad position. You choose half of the bowls, so at least one bowl with the smallest number is among them, and it gets smaller. So there is a new smallest number, and only chosen bowls can have it, which are at most half of all. Second, from any other position, one turn can lead to a bad one. At least half of the bowls have more than the smallest number. Choose half of the bowls among them, and lower them all to exactly the smallest number. Now these bowls and at least one more have it, which is more than half. At last, a position without any turn has more than half of its bowls empty, so it is bad. So a player in a bad position always gives a good one to the other player, who gives back a bad one. The number of cherries gets smaller each time, and at the end the player with the bad position cannot move.
ways:
  - name: Table of all positions
    time: O(number of positions × number of turns)
    note: Good for testing and for finding the rule.
  - name: Count the smallest ones
    time: O(n)
    note: The whole answer is one comparison.
tips:
  - Look first at positions where no move is possible. What do they all have in common?
  - Solve very small games with a program, and compare the lost positions.
  - A rule for lost positions needs two proofs. Every move breaks it, and from outside, some move leads back.
twists:
  - change: The player who cannot move wins.
    then: Then the end of the game is different, and the rule must be found again with a table.
  - change: A turn must use exactly one bowl.
    then: This is the normal game of Nim. The XOR of all numbers decides.
  - change: A turn may use any number of bowls from 1 up to half of them.
    then: Then you are not forced to touch a smallest bowl any more, and the simple count is not enough.
practice:
  name: Thanos Nim
  url: https://codeforces.com/problemset/problem/1162/E
bug:
  hints:
    - In the samples, the number of smallest bowls is never exactly half.
    - Play with two bowls that have 1 and 2 cherries. What is a good first turn?
  broken: 'return smallestBowls < bowls.length / 2 ? 1 : 2'
  fixed: 'return smallestBowls <= bowls.length / 2 ? 1 : 2'
  why: If exactly half of the bowls have the smallest number, the other half can be lowered to it. So the first player wins here too, and the broken line says the opposite.
---
On a table, there are `n` bowls with cherries, and `n` is an even number. Two players take turns.

In each turn, a player chooses exactly half of the bowls. From each chosen bowl, the player must take at least one cherry. It can be a different number for each bowl, and it can also be all cherries of the bowl.

If more than half of the bowls are empty, no turn is possible. The player who cannot move loses.

Both players play as well as possible. Who wins?

## Input

The first line has `n`. The second line has the `n` numbers of cherries.

## Output

Print 1 if the player who begins wins, and 2 if the other player wins.

## Limits

- `2 ≤ n ≤ 200,000`, and `n` is even
- each bowl has from `1` to `1,000,000,000` cherries
