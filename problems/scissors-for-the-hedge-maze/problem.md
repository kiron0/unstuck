---
title: Scissors for the hedge maze
level: medium
topic: shortest-paths
added: 2026-12-31T23:23:00+06:00
summary: You may cut through a few hedges on your way out of a maze. What is the smallest number of steps?
time: 3
memory: 256
samples: 2
notes:
  - With one cut through the hedge below the start, 6 steps are enough. Without a cut, there is no way out at all.
  - Two hedges must be cut, but the scissors are only good for one.
hints:
  - Without scissors, how do you find the shortest way through a maze?
  - You stand on the same field twice, once with 2 cuts left and once with none. Is this the same situation?
  - Search in waves, and carry the number of cuts that are left. If you come to a field later than before, this is only useful if you have more cuts left than at every earlier visit. So store the best number of cuts for each field.
quiz:
  options: [graphs, dynamic-programming, backtracking]
  tell: >-
    Every step costs the same, so a search in waves is right. But the field alone does not say what you can still do, so the cuts that are left belong to the situation.
thinking:
  limits: >-
    The maze has up to 40,000 fields, and you have up to 30 cuts. So there are at most 1,240,000 situations with four neighbours each. This is fine for a search in waves.
  slow: >-
    Try all ways with a recursion. The number of ways explodes even in a small maze.
  pattern: >-
    All steps cost the same, so the first wave that reaches the exit gives the answer. A field can be visited more than once, because a long way with many cuts left can be worth more than a short way with none.
  build: >-
    Store for each field the most cuts that were left at any visit, and start with -1. The first wave has the start with k cuts. For each entry of a wave, look at the four neighbours. A hedge costs one cut. If the cuts would fall below 0, or if they are not more than the stored number, skip this step. Otherwise store the number and put the neighbour into the next wave. When the exit is reached, print the number of waves.
  corners: >-
    A maze with only one field needs 0 steps. With 0 cuts, this is an ordinary maze. If the waves run out before the exit is reached, print -1.
complexity:
  time: O(h × w × k)
  space: O(h × w × k)
  why: Each new visit to a field must have more cuts left than the visits before, so a field enters the waves at most k + 1 times.
method:
  name: Waves with a supply
  spot:
    - Shortest way with steps that all cost the same
    - A small supply can break a rule a few times
    - The same place with more supply is a better place
  steps:
    - Put the place and the supply into the wave.
    - Store the best supply for each place.
    - Go on only if you bring more than ever before.
    - Stop when the goal is reached.
  why: >-
    The waves handle the situations in the order of their steps. Suppose that you come to a field with some cuts left, and there was an earlier visit with at least as many. Everything that you can do now was also possible then, and it took no more steps. So this visit can be dropped, and no better answer is lost. All other visits are kept. So the exit is reached in the first wave in which any allowed way can reach it. Each kept visit raises the stored number of the field, and this number is between 0 and k. That is why the search ends.
ways:
  - name: One table for field and cuts
    time: O(h × w × k)
    note: Mark each pair of field and cuts as seen. This is the same search with a little more work.
  - name: Fewest cuts first
    time: O(h × w)
    note: A search with costs 0 and 1 finds the way with the fewest cuts. It answers if there is a way at all, but it does not find the shortest one.
  - name: Waves with the best supply
    time: O(h × w × k)
    note: One number for each field is enough, and in practice, most visits are dropped.
tips:
  - When a shortest way is wrong because of a limited supply, make the supply a part of the place.
  - If k is at least h + w - 3, you can cut straight through, and the answer is h + w - 2.
  - Do not mark a field as done just because it was visited. Ask what a later visit could do better.
twists:
  - change: Cutting a hedge takes 5 extra minutes, but you may cut as often as you like.
    then: The steps have different costs now, and there is no supply. Use Dijkstra on the fields alone.
  - change: Some fields have new scissors with 3 more cuts.
    then: The supply can grow. Add the set of scissors that were already taken to the situation, because each pair can be used only once.
  - change: You want the fewest cuts and not the fewest steps.
    then: Use a search in which open fields cost 0 and hedges cost 1.
practice:
  name: Shortest Path in a Grid with Obstacles Elimination
  url: https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/
bug:
  hints:
    - In the samples, the shortest way to a field is also a good way to go on from there.
    - A quick way to some field uses up all your cuts. A slow way saves them for a hedge that comes later. What happens to the slow way?
  broken: 'if (cuts < 0 || most[field] >= 0) continue'
  fixed: 'if (cuts < 0 || most[field] >= cuts) continue'
  why: The broken line closes each field after the first visit. A later visit with more cuts left can be the only one that gets through a hedge further on.
---
You stand in the top left corner of a garden maze, and the exit is in the bottom right corner. In one step, you can go up, down, left or right to the next field. Some fields are full of hedge.

You have a pair of scissors with you. With one cut, you can walk through one field of hedge. But the scissors are old, and after `k` cuts, they will break.

What is the smallest number of steps to the exit?

## Input

The first line has `h`, `w` and `k`, the height and the width of the maze and the number of cuts. Each of the next `h` lines has `w` characters. A `.` is an open field, and a `#` is a hedge. The first and the last field are always open.

## Output

Print the smallest number of steps, or `-1` if you cannot reach the exit.

## Limits

- `1 ≤ h, w ≤ 200`
- `0 ≤ k ≤ 30`
