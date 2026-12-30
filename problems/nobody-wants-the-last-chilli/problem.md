---
title: Nobody wants the last chilli
level: medium
topic: games
added: 2026-12-30T15:30:00+06:00
summary: Two friends eat chillies from bowls, and whoever eats the very last one loses. How many first moves win?
time: 1
memory: 256
samples: 2
notes:
  - In the first game, only one move wins, which is to leave 1 chilli in the bowl with 3. In the second game, the other friend can always copy your move, so no first move wins.
  - Eat 6 chillies and leave one. Then your friend must eat the last one.
hints:
  - Look at tiny games first, where each bowl has only one chilli. Then there is no choice at all. Who loses with 1, 2, 3 or 4 bowls?
  - In the usual game, the last move wins, and you decide it with the XOR of all bowls. Does it matter for a game with large bowls that the last move loses instead?
  - The rules only differ at the very end, when all bowls have one chilli. The player who makes the last large bowl small can choose whether an even or an odd number of single chillies is left. So for all other games, count the moves that make the XOR zero.
quiz:
  options: [dynamic-programming, matching, greedy]
  tell: >-
    Two players, open information, and the one who cannot avoid the last move loses. You need to know which positions are lost, and these are found with XOR.
thinking:
  limits: >-
    There are up to 200,000 bowls with up to a billion chillies each. So you cannot look at positions one by one, and you need a rule for them.
  slow: >-
    Work out for each position whether it is lost, from small ones to large ones. That works for about three bowls with a few chillies.
  pattern: >-
    It is the famous game with heaps, but with the turned ending. The turned ending only matters when nobody has a choice any more. Until then, the same positions are good and bad.
  build: >-
    If each bowl has exactly one chilli, just count the bowls. With an even number, you win whatever you do, so each bowl is a winning move. With an odd number, no move wins. In all other games, compute the XOR of all bowls. For each bowl, the XOR with this value gives the size that it would need. If this size is smaller than the bowl, there is a winning move here.
  corners: >-
    If the XOR is 0, no bowl can get smaller in this way, and the answer is 0. With exactly one large bowl, there is always one winning move, and the count still gives 1, although you leave another number there than in the usual game.
complexity:
  time: O(n)
  space: O(n)
  why: For each game, one walk computes the XOR, and a second one counts the bowls that can be made small enough.
method:
  name: Heaps with a turned ending
  spot:
    - Two players take from separate heaps
    - The last move loses instead of winning
    - Heaps with one item leave no choice
  steps:
    - Solve the games where all heaps have one item by counting.
    - For all others, compute the XOR of the heaps.
    - Zero means that the player to move loses.
    - Otherwise, count the heaps that can be made small enough to reach zero.
  why: >-
    Call a game late if all bowls have one chilli. If there is exactly one large bowl, the player to move can empty it or leave 1 in it, and so choose whether the number of single chillies is odd. An odd number is lost for the other player, so this game is won, and its XOR is not 0. Now take a game with two or more large bowls. If the XOR is 0, each move makes it different from 0 and leaves at least one large bowl. If it is not 0, some move makes it 0. After that move, at least one large bowl is still there, and a single large bowl never has an XOR of 0, so there are at least two. So the players keep these roles until one large bowl is left, and it is always the player with XOR not 0 who meets it.
ways:
  - name: Work out all positions
    time: exponential
    note: Good for testing and for finding the rule.
  - name: Try each move and test the rule
    time: O(n × a)
    note: The sizes a of the bowls go up to a billion, so this is too slow.
  - name: One target size for each bowl
    time: O(n)
    note: In each bowl, at most one new size can win.
tips:
  - Write a tiny search over all positions first. Print the lost ones and compare them with the XOR. The exception jumps out at once.
  - Do not only answer who wins. If you know how to count the winning moves, you can also play the game.
  - When a rule of a game is turned around, look for the moment when it starts to matter. Often it is only the end.
twists:
  - change: Whoever eats the last chilli wins.
    then: Drop the special case. The XOR alone decides.
  - change: You may eat at most k chillies in one move.
    then: Replace each bowl by its remainder modulo k + 1. The special case is then a game where all remainders are 0 or 1.
  - change: You may also split a bowl into two instead of eating.
    then: Work out a value for each bowl size with the rule of the smallest missing number, and look for a pattern.
practice:
  name: M&M Game
  url: https://www.spoj.com/problems/MMMGAME/
bug:
  hints:
    - In the samples, there is always a bowl with more than one chilli.
    - There are two bowls with one chilli each, and you must begin. Who eats the last one?
  broken: 'if (bowls.every((bowl) => bowl === 1)) return bowls.length % 2 ? bowls.length : 0'
  fixed: 'if (bowls.every((bowl) => bowl === 1)) return bowls.length % 2 ? 0 : bowls.length'
  why: The broken line uses the ending of the usual game, where the last move wins. Here, the last chilli loses. With an odd number of single chillies, the player who begins also eats the last one, so no first move wins.
---
On a table, there are `n` bowls with chillies. You and a friend take turns, and you begin. In each turn, a player chooses one bowl and eats at least one chilli from it, or as many as they like, up to the whole bowl.

The later it gets, the hotter it feels. Whoever eats the very last chilli on the table loses the game.

Both of you play as well as possible. How many different first moves let you win for sure? Two moves are different if you choose another bowl or eat another number of chillies.

You play several games.

## Input

The first line has `q`, the number of games. Two lines follow for each game. The first one has `n`, and the second one has the numbers of chillies in the `n` bowls.

## Output

Print one line for each game, with the number of first moves that win.

## Limits

- `1 ≤ q ≤ 1,000`
- `n ≥ 1`, and all games together have at most `200,000` bowls
- each bowl has from `1` to `1,000,000,000` chillies
