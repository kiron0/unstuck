---
title: Never the same pile again
level: medium
topic: games
added: 2027-01-01T22:10:00+06:00
summary: Two players take one stone at a time, but never from the pile the other one has just used. Who wins?
time: 1
memory: 256
samples: 2
notes:
  - In the first game, the first player takes the only stone, and the second one cannot move. In the second game, the first player takes a stone from one pile, the second one takes the last stone from the other pile, and then nothing is left.
  - There are 7 stones, and no pile is larger than the other two together. So all stones will be taken, and the first player takes the last one.
hints:
  - Play with one single pile of 4 stones. What happens after the first move?
  - A very large pile helps the first player. How large must it be, so that the first player can always come back to it?
  - If no pile has more than half of all stones, a careful player can make sure that all stones are taken. Who takes the last stone then?
quiz:
  options: [heaps, dynamic-programming, number-theory]
  tell: >-
    Two players move in turn, and the one who cannot move loses. Look for a simple fact about the piles that one player can keep true until the end.
thinking:
  limits: >-
    There can be 100,000 piles with up to 1,000,000,000 stones each. Playing the game move by move is impossible. But the sum and the largest pile are found in one pass.
  slow: >-
    For each situation, try all moves, and see if one of them leads to a situation that is lost for the other player.
  pattern: >-
    Small examples show two kinds of games. Either one pile is so large that one player lives from it, or all stones get used up. Then only odd or even counts.
  build: >-
    Add up all stones and find the largest pile. If the largest pile has more stones than all the others together, the first player wins. Otherwise, the first player wins exactly when the number of stones is odd.
  corners: >-
    With a single pile, the first player always wins. If the largest pile is exactly as large as the rest, it is not large enough. The sum can be larger than usual whole numbers in some languages.
complexity:
  time: O(n)
  space: O(1)
  why: Each pile is looked at once, for the sum and for the largest one.
method:
  name: A fact that one player can keep true
  spot:
    - Two players take turns
    - The last move decides
    - The numbers are too large to play through
  steps:
    - Solve small cases with a program.
    - Look for a fact that separates them.
    - Show that one player can always keep it.
    - Use the fact instead of the game.
  why: >-
    Suppose one pile has more stones than all the others together. The first player takes from this pile in every move. The second player must always use other piles, and they run out first. So the first player wins. Now suppose that no pile has more than half of the stones, that the number of stones is even, and that it is your turn. The other player answers as follows. After your move, if some pile has half of the old sum, the other player takes from it. It is not the pile you have just used, since that one is smaller now. Otherwise, any allowed pile is fine. After both moves, again no pile has more than half, and the number is even. This goes on until no stone is left and it is your turn, so you lose. If the number of stones is odd, the first player takes one stone from the largest pile and is then the one who answers.
ways:
  - name: Try all moves
    time: far too much
    note: Good for a few piles with few stones. It shows the pattern.
  - name: Play with a heap
    time: O(s × log(n))
    note: Both players always take from the largest allowed pile. This gives the right winner, but it takes one step for each of the s stones.
  - name: Sum and largest pile
    time: O(n)
    note: Two numbers are enough.
tips:
  - For a game with a strange rule, let a small program find the winner for tiny cases first.
  - Look at extreme cases, like one single pile or one very large pile.
  - If all moves are always played to the end, only odd or even matters.
twists:
  - change: The player who takes the last stone loses.
    then: Solve small cases again, and look for a new fact. Do not just turn the old answer around.
  - change: A player may take any number of stones from a pile, and all piles are always allowed.
    then: This is the game of Nim. Join all pile sizes with XOR, and the first player wins if the result is not 0.
  - change: The last three used piles are closed.
    then: The border is no longer at half of the stones. Try small cases to find it.
practice:
  name: Stoned Game
  url: https://codeforces.com/problemset/problem/1396/B
bug:
  hints:
    - In the samples, the number of stones alone is enough to find the winner.
    - Try one pile with 4 stones. Who wins, and what does the broken code say?
  broken: 'const firstWins = total % 2 === 1'
  fixed: 'const firstWins = total % 2 === 1 || largest > total - largest'
  why: If one pile is larger than all the others together, not all stones are taken. The broken line forgets this case.
---
Two players have `n` piles of stones. They take turns. In each turn, a player takes exactly one stone from a pile. But there is one rule: you may not use the pile from which the other player took a stone in the turn just before.

A player who cannot move loses the game. This happens if there is no stone left, or if the only stones left are in the forbidden pile.

Both players play as well as possible. Who wins, the first player or the second one? Answer this for `t` games.

## Input

The first line has `t`. Then the games follow with two lines each. The first one has `n`, and the second one has the `n` sizes of the piles.

## Output

For each game, print `first` or `second` on a line of its own.

## Limits

- `1 ≤ t ≤ 1,000` and `1 ≤ n ≤ 100,000`
- all games together have at most `200,000` piles
- each pile has from `1` to `1,000,000,000` stones
