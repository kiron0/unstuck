---
title: Rolling the snow together
level: hard
topic: games
added: 2027-01-01T00:23:00+06:00
summary: Two children roll the first heaps of a row into one and score its value. How far ahead is the first one?
time: 2
memory: 256
samples: 2
notes:
  - The first child rolls all four heaps together and gets 5 points. Then only one heap is left, and the game is over.
  - There is only one possible move, and it costs 3 points.
hints:
  - The score of a move is the value of the first heap after the move. Can you say this number without knowing the moves before?
  - It is always the sum of the first heaps of the original row. So a move is only the choice of a new end. Which ends are allowed?
  - Let best(i) be the largest lead of the child who moves, if the new end must be at place i or later. Either the child stops at i and gets the sum up to i minus best(i + 1), or the child goes farther, which is best(i + 1). Compute this from the end.
quiz:
  options: [dynamic-programming, prefix-sums, stacks]
  tell: >-
    Two players take turns, both play perfectly, and the lead counts. The state is a single place in the row, and you work from the end of the game to the start.
thinking:
  limits: >-
    There are up to 200,000 heaps, so there are 2^199,999 ways to play. But after each move, only the place where the first heap ends is important. This leaves 200,000 states, and each of them must take one step.
  slow: >-
    Try every move with a recursion, and give back the largest lead. This works for about 18 heaps.
  pattern: >-
    Rolling heaps together does not change the total value of a beginning. So each move scores a sum that you know in advance, no matter how the game went. The game is only about who takes which ends.
  build: >-
    Compute the running totals. At the end of the row, there is only one move, so the lead is the total of all heaps. Walk back from the last but one heap to the second heap. At each place, the new best lead is the larger one of the old best lead and the total up to this place minus the old best lead. The value at the second heap is the answer.
  corners: >-
    A move must take at least two heaps, so the first end is the second heap and not the first one. With two heaps, there is only one move. The values can be negative, and then the first child can end up behind. The numbers can be about 400,000,000,000,000, so use 64 bits.
complexity:
  time: O(n)
  space: O(n)
  why: One walk forwards for the totals, and one walk back with one comparison for each place.
method:
  name: The lead of the player to move
  spot:
    - Two players with opposite goals
    - Points are given for each move
    - The state is small and only moves forward
  steps:
    - Describe a state as simply as possible.
    - Define the largest lead of the player to move.
    - A move is worth its points minus the lead of the other player.
    - Start at the end of the game.
  why: >-
    After a move, the first heap has the value of all original heaps up to some place. So a move that ends at place i always scores the total up to i. After that, the other child must choose an end behind i. This child also plays for the largest lead, so the first one keeps the points minus that lead. This is the total up to i minus best(i + 1). If the child does not stop at i, the end is i + 1 or later, and best(i + 1) is by definition the largest lead for this choice. The larger one of both is right for place i. At the last heap, there is only one choice, and from there, all values follow.
ways:
  - name: Try all moves
    time: O(2^n)
    note: Play the real game with a list of heaps. Good for testing.
  - name: Compare all ends for each state
    time: O(n²)
    note: For each place, go through all later ends. Then notice that the best result of the later ends is already known.
  - name: One best value from the back
    time: O(n)
    note: The walk back needs only one number.
tips:
  - Keep only one number for a game with points, the lead of the player to move. The other player then has the same number with a minus sign.
  - Look for something that no move can change. Here, it is the total of each beginning of the row.
  - If a state looks at all later choices, define it as "at i or later". Then each state needs only two cases.
twists:
  - change: The winner is only the child who makes the last move.
    then: The first child can always roll everything together at once and wins immediately.
  - change: A child may roll at most k heaps in one move.
    then: The next end is in a window of fixed length. Keep the best value of this window in a queue.
  - change: The points are the value of all heaps that were not rolled in this move.
    then: Subtract the total up to the end from the total of the row, and the same walk works.
practice:
  name: Stone Game VIII
  url: https://leetcode.com/problems/stone-game-viii/
bug:
  hints:
    - In the samples, the first heap alone would not be a good choice.
    - The heaps are 10, -20 and 1. Can the first child get 10 points with the first heap only?
  broken: 'for (let end = n - 2; end >= 0; end--) {'
  fixed: 'for (let end = n - 2; end > 0; end--) {'
  why: Each move has to roll at least two heaps together. The broken line also allows a move that takes only the first heap, and this move does not exist.
---
Two children have built a row of `n` snow heaps. Each heap has a value. Clean snow is good, but there are stones and mud in some heaps, so a value can also be negative.

The children take turns. In each turn, a child rolls the first heaps of the row together into one big heap. It must be at least two heaps, but it can be more. The value of the new heap is the sum of the old values, and the child gets this many points. The new heap is now the first one in the row.

When there is only one heap left, the game is over. Each child wants to have as large a lead over the other one as possible, and both play perfectly.

How many points more than the second child does the first child have at the end?

## Input

The first line has `n`. The second line has `n` numbers, the values of the heaps from the first to the last.

## Output

Print the points of the first child minus the points of the second child.

## Limits

- `2 ≤ n ≤ 200,000`
- each value is from `-1,000,000,000` to `1,000,000,000`
