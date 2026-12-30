---
title: Two bowls of cherries
level: medium
topic: games
added: 2026-12-30T07:20:00+06:00
summary: Take cherries from the fuller bowl, in multiples of what is in the other one. Who empties a bowl first?
time: 1
memory: 256
samples: 2
notes:
  - With 6 and 4, there is only one move, to 2 and 4. Then the second player takes all four. With 12 and 5, the first player takes 5 and leaves 7 and 5. With 3 and 4, the second player gets 3 and 1 and wins.
  - The moves are forced. The bowls go from 8 and 5 to 3 and 5, then to 3 and 2, and then to 1 and 2. Now the second player empties a bowl.
hints:
  - Play a few games on paper. When do you have only one possible move?
  - If the larger number is less than twice the smaller one, you can only take the smaller number once. And if you have a choice, can you use it to hand over exactly the position that you want?
  - You can. Suppose that you have a choice. Either it is good to leave the smallest rest to the other player, or it is good to be the one who gets it. By taking a little less, you force the other player to make this last step for you. So whoever has a choice first wins.
quiz:
  options: [shortest-paths, tries, prefix-sums]
  tell: >-
    Two players move in turn, and nothing is hidden. For each position, the player to move either wins for sure or loses for sure.
thinking:
  limits: >-
    The numbers go up to a billion, and there are up to 100,000 games. A table over all positions is not possible.
  slow: >-
    For each position, try all moves, and look if one of them leads to a position in which the other player loses.
  pattern: >-
    A position without a choice just passes the turn. The first real choice decides the game, whatever comes after it.
  build: >-
    Call the larger number a and the smaller one b. If a equals b or if a is at least 2 × b, the player to move wins. If not, the only move leads to b and a - b, and it is the turn of the other player. Repeat this until somebody wins.
  corners: >-
    If both bowls hold the same number, the first player empties one at once. The smaller number can be in the first or the second place of the input. The smaller number never gets to 0 before somebody has won.
complexity:
  time: O(t × log v)
  space: O(t)
  why: Here v is the largest number. As long as moves are forced, the numbers shrink like in the search for a greatest common divisor. After two moves, the larger number is less than half as large, so there are at most about 45 steps.
method:
  name: Whoever has a choice wins
  spot:
    - A game with two numbers that shrink
    - Many positions have only one move
    - With a choice, you can also stop just before the end of a series
  steps:
    - Find out when a move is forced.
    - Follow the forced moves, and count whose turn it is.
    - At the first choice, the player to move wins.
    - Check with a small table.
  why: >-
    Suppose that a is at least 2 × b, and let r be what is left if you take b as often as possible. Look at the position with b and r. If r is 0, you win at once. If the player to move loses at b and r, you go there directly and win. If the player to move wins there, you leave b and r + b. This number is smaller than 2 × b and larger than b, so the other player has only one move, which leads to b and r. Then it is your turn in a winning position. So with a choice, you always win.
ways:
  - name: A table of all positions
    time: O(v³)
    note: For numbers up to about 100. Good for finding the rule.
  - name: Follow the forced moves
    time: O(t × log v)
    note: A short loop, like the search for a greatest common divisor.
  - name: Compare with the golden ratio
    time: O(t)
    note: The first player wins if both numbers are equal or if a × a - a × b - b × b is positive. This means that a / b is larger than about 1.618.
tips:
  - In a new game, first look for positions with only one move. They carry the result from the end back to the start.
  - The proof does not tell you directly which move wins, only that one of two moves does.
  - Print a small table of winning positions. A border that looks like a straight line is a hint for a formula with a ratio.
twists:
  - change: Whoever empties a bowl loses.
    then: The proof still works while r is not 0. The end needs a new look, because now you want to leave the last step to the other player.
  - change: You may only take the smaller amount once or twice.
    then: Then you cannot always reach the smallest rest. Make a table and look for a new rule.
  - change: Print a winning first move.
    then: Try the two moves from the proof, and check with the loop which one leaves a losing position.
practice:
  name: Euclid's Game
  url: https://open.kattis.com/problems/euclidsgame
bug:
  hints:
    - In the samples, the two bowls never hold the same number.
    - Both bowls hold 5 cherries. Who wins, and what does the program do?
  broken: 'if (large >= 2 * small) return turn'
  fixed: 'if (large >= 2 * small || large === small) return turn'
  why: With equal bowls, the first player takes everything from one bowl and wins at once. The broken line plays on with an empty bowl and gives the win to the other player.
---
Two friends play a game with two bowls of cherries. They take turns. In each turn, a player takes cherries from the bowl with more of them. The number of cherries that are taken must be a multiple of the number in the other bowl, so once this number, or twice, or three times, and so on. If both bowls hold the same number, the player chooses one of them.

For example, if there are `12` and `5` cherries, a player can take `5` or `10` from the first bowl.

Whoever empties a bowl wins the game and may eat the rest. Both friends play as well as possible. Who wins?

## Input

The first line has `t`, the number of games. Each of the next `t` lines has the numbers of cherries in the two bowls.

## Output

For each game, print `first` if the player who begins wins, and `second` if not.

## Limits

- `1 ≤ t ≤ 100,000`
- each bowl has from `1` to `1,000,000,000` cherries
