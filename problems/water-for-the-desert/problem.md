---
title: Water for the desert
level: medium
topic: dynamic-programming
added: 2026-12-30T14:30:00+06:00
summary: Some places on a desert map cost water and some give it. With how little can you start and never run dry?
time: 1
memory: 256
samples: 2
notes:
  - Go right, right and down. You start with 6, and after the four places you have 4, 1, 2 and 0.
  - The first place gives water at once, and it is enough for the only way.
hints:
  - Suppose that you already stand on the last place. How much water did you need just before you stepped on it?
  - From the start, you would have to remember two things, the water that you have now and the lowest point so far. From the end, one number is enough. Ask for each place how much you need when you arrive there.
  - From a place, you continue to the right or down, and you choose the side that needs less. Before you step on the place itself, you need this amount minus what the place gives, but never less than 0.
quiz:
  options: [greedy, shortest-paths, two-pointers]
  tell: >-
    You only move right or down, so the grid can be filled in one order. The need of a place follows from the needs of its two next places, if you begin at the end.
thinking:
  limits: >-
    There are at most 490,000 places, and each one has only two next places. One walk over the whole map is easily possible.
  slow: >-
    Try all ways. Even on a map with 20 rows and 20 columns, there are more than 35,000,000,000.
  pattern: >-
    The way with the most water in the end can have a terrible dry part in the middle. So the sum of a way does not decide. But the need from a place to the end is a clear number that does not depend on how you got there.
  build: >-
    Begin at the last place. After it, you need nothing more, so its need is the water that it costs, or 0 if it gives some. For each other place, from the end to the start, take the smaller need of the place on the right and the place below. Subtract what the place gives, and if the result is below 0, use 0. The need of the first place is the answer.
  corners: >-
    The first and the last place count too. In the last row, you can only go right, and in the last column, only down. Water that is left over at a place cannot make an earlier need smaller, so do not carry numbers below 0.
complexity:
  time: O(n × m)
  space: O(m)
  why: Each place is looked at once, together with its two next places. One row of needs is enough, because the row below is replaced from right to left.
method:
  name: Ask for the need, from the end
  spot:
    - You must never fall below a limit on the way
    - The smallest start is wanted
    - Each step only leads forwards
  steps:
    - Define the need of a place as the smallest amount when you arrive.
    - Work out the need of the last place.
    - Go backwards, and choose the next place with the smaller need.
    - Subtract what the place gives, but stop at 0.
  why: >-
    Suppose that the needs of the next places are right. When you arrive at a place with some water, you add what it gives. After that, you must not be below 0, and you must have at least the need of the next place that you choose. The need of a next place is never below 0, so the second condition covers the first one. It is easiest to fulfil for the next place with the smaller need. So the smallest amount on arrival is this need minus the gift, and it cannot be below 0, because you cannot arrive with less than nothing.
ways:
  - name: Try all ways
    time: exponential
    note: Good for testing on maps of up to about 6 by 6.
  - name: Guess the start and check it
    time: O(n × m × log a)
    note: For a fixed start, keep the most water for each place. Then search for the smallest start that works.
  - name: Needs from the end
    time: O(n × m)
    note: One walk, and nothing to guess.
tips:
  - If a question from the front needs two numbers for each place, try it from the back.
  - Put a very large number around the map on the right and below. Then the last row and the last column need no special case.
  - Test a map where a lot of water stands behind a dry place. It shows at once whether you carry left over water backwards.
twists:
  - change: You must also have at least 5 litres in the end.
    then: Start with a need of 5 behind the last place instead of 0.
  - change: Your bottle holds at most c litres.
    then: If a need is above c, this place cannot be used. The rest stays the same.
  - change: You may walk in all four directions, but each place gives water only once.
    then: There is no simple order any more, and the question becomes very hard in general.
practice:
  name: Dungeon Game
  url: https://leetcode.com/problems/dungeon-game/
bug:
  hints:
    - In the samples, no place has more water than you need later.
    - A place gives 9 litres, and behind it, you need 2. How much do you need when you arrive there?
  broken: need[j] = Math.min(need[j], need[j + 1]) - map[i][j]
  fixed: need[j] = Math.max(0, Math.min(need[j], need[j + 1]) - map[i][j])
  why: The broken line can say that you need less than nothing at a place. Then the water that you find there seems to help you earlier on the way, before you have found it. The need must stop at 0.
---
You want to cross a desert on foot. The map is a grid with `n` rows and `m` columns. You start on the place at the top left and want to reach the place at the bottom right. From each place, you only go to the next one on the right or the next one below.

The number on each place says how your water changes there. At a well, you get some litres. On a hot dune, you drink some. Each place on your way counts, also the first and the last one.

Your water may drop to exactly 0 litres, but never below. What is the smallest number of litres that you must carry when you step onto the first place?

## Input

The first line has `n` and `m`. Each of the next `n` lines has `m` whole numbers. A number above zero means that you get this many litres, and a number below zero means that you drink this many.

## Output

Print the smallest number of litres at the start.

## Limits

- `1 ≤ n, m ≤ 700`
- each number is from `-1,000` to `1,000`
