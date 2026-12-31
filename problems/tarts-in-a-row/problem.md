---
title: Tarts in a row
level: medium
topic: games
added: 2026-12-31T02:30:00+06:00
summary: Two friends take plates with tarts from the front of a row. Who takes many plates lets the other one take even more.
time: 2
memory: 256
samples: 2
notes:
  - Take one plate with 2 tarts. Your friend can take one or two plates. With two plates, they get 7 + 9 = 16, and you get the last 8 tarts. If they take one plate, you take the last two. If you take two plates at the start, they can take both other plates.
  - You take both plates at once.
hints:
  - What do you have to know about a moment in the game to play on in the best way? The tarts that were eaten before do not matter.
  - You need the first plate that is left and the largest number of plates that anybody has taken so far. For such a moment, how do you find the best result of the one who moves?
  - Try each allowed number of plates. After that, the friend is at the move and gets the best result for the new moment. All that is left over is yours. So begin at the end of the row, where nothing is left.
quiz:
  options: [greedy, prefix-sums, two-pointers]
  tell: >-
    Two players move in turn, and both play as well as they can. The value of a moment comes from the values of the moments that can follow.
thinking:
  limits: >-
    There are up to 500 plates. A moment has two numbers, both at most 500, so there are at most 250,000 moments. Each one has up to 500 moves, but most of these reach the end of the row at once.
  slow: >-
    Play out all possible games. The number of games grows so fast that this only works for about 15 plates.
  pattern: >-
    It does not matter who took which tarts before. The rest of the game is the same for both players, so one table is enough for both of them.
  build: >-
    Compute how many tarts are left from each plate on. Then fill the table from the last plate to the first one. If the player can take everything that is left, this is the best move. Otherwise, try each number of plates. The new largest number is the larger one of the old one and this number. The result is all tarts that are left minus the best result of the other one in the new moment. Keep the largest result.
  corners: >-
    The largest number never goes down, so a small move does not shrink the limit. If twice this number reaches the end of the row, take everything. With one plate, the answer is just this plate.
complexity:
  time: O(n³)
  space: O(n²)
  why: There are n × n moments with up to n moves each. As moves that reach the end are skipped, only about n³ / 12 steps remain.
method:
  name: Rest minus the best of the other one
  spot:
    - Two players share a fixed amount
    - Both follow the same rules
    - The rest of the game depends on a few numbers only
  steps:
    - Describe a moment with as few numbers as possible.
    - Start with moments at the end.
    - For each move, subtract the best of the other one from the rest.
    - Keep the largest result.
  why: >-
    At each moment, all tarts that are left will be eaten by one of the two. After my move, the other one plays in the best way and gets the value of the new moment. Everything else goes to me, both now and later. So my result for this move is the rest minus this value, and the best move is the one with the largest result. The value of the new moment is known, because each move takes at least one plate and brings the game closer to the end.
ways:
  - name: Play out all games
    time: exponential
    note: Good for testing. With stored results, it becomes the fast way.
  - name: Table with the lead of the player
    time: O(n³)
    note: Store the difference between both players. The next move turns its sign around.
  - name: Rest minus the best of the other one
    time: O(n³)
    note: Needs only the sums from the end and one table.
tips:
  - Always write the value from the view of the one who moves. Then you do not need a second table for the other player.
  - Before you code, ask which facts about the past still matter. Here, it is only the largest number of plates taken at once.
  - Look for moments where the best move is clear. Skipping them makes the code shorter and faster.
twists:
  - change: You also want to know how many plates to take first.
    then: Store the best move together with the value, or find the move that gives the value at the start.
  - change: The friend always takes as many plates as possible.
    then: Your moves still need a table, but the answer to each of them is fixed.
  - change: Plates can be taken from both ends of the row.
    then: A moment needs both ends and the limit, so the table has one more dimension.
practice:
  name: Stone Game II
  url: https://leetcode.com/problems/stone-game-ii/
bug:
  hints:
    - In the samples, the game ends before a small move after a large one matters.
    - Somebody took 2 plates, and then somebody takes 1. How many plates may the next one take?
  broken: 'const other = best[plate + take][take]'
  fixed: 'const other = best[plate + take][Math.max(largest, take)]'
  why: The limit depends on the largest number of plates that was ever taken at once. The broken line uses only the last move. So after a small move, the limit becomes too small.
---
You and a friend eat tarts. There are `n` plates in a row, and each plate has some tarts on it. You take turns, and you begin.

In each turn, a player takes some plates from the front of the row, at least one, and eats all tarts on them. At the start, you may take one or two plates. After that, the limit is twice the largest number of plates that anybody has taken in one turn so far. So if this largest number is 3, the next player may take 1 to 6 plates.

The game ends when all plates are gone. Both of you want to eat as many tarts as possible, and both play in the best way. How many tarts do you get?

## Input

The first line has `n`. The second line has the numbers of tarts on the plates from front to back.

## Output

Print the number of tarts that you get.

## Limits

- `1 ≤ n ≤ 500`
- each plate has from `1` to `1,000,000` tarts
