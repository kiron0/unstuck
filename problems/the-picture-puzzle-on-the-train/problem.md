---
title: The picture puzzle on the train
level: medium
topic: graphs
added: 2026-12-30T13:30:00+06:00
summary: Seven tiles slide around one gap in a small tray. What is the fewest slides that put the picture right?
time: 1
memory: 256
samples: 2
notes:
  - The first tray is already right. In the second one, tile 7 slides to the left. In the third one, tiles 6 and 7 are swapped, and no slides can repair that.
  - Tile 3 slides up, and then tile 7 slides to the left.
hints:
  - What does the tray look like after one slide? Think of each way the tray can look as a place, and of each slide as a road between two places.
  - There are only 40,320 ways to put seven tiles and a gap in the tray. But there can be 100,000 questions, so you cannot search again for each of them.
  - A slide can always be undone. So the way from a tray to the finished picture is as long as the way back. Search once, from the finished picture outwards.
quiz:
  options: [dynamic-programming, greedy, backtracking]
  tell: >-
    Each look of the tray leads to a few others with one slide, and you want the fewest slides. That is a shortest way in a graph where all roads are equally long.
thinking:
  limits: >-
    Eight things have 40,320 orders, which is few. With 100,000 trays to answer, each answer must be a simple look into a table.
  slow: >-
    Search from each given tray until the picture is right. One search can visit 20,160 looks of the tray, so 100,000 searches are far too many.
  pattern: >-
    All questions have the same goal, and slides work in both directions. So one search from the goal answers all of them.
  build: >-
    Write a tray as a text of eight digits, with 0 for the gap. Put the finished picture into a queue with 0 slides. Take the first tray out of the queue, find its gap, and swap the gap with each of its two or three neighbours. Each tray that you have not seen before gets one slide more and goes to the end of the queue. When the queue is empty, look up each question.
  corners: >-
    The last place of the upper row and the first place of the lower row follow each other in the text, but they are not neighbours in the tray. Trays that the search never reaches cannot be repaired. The answer is 0 if the picture is already right.
complexity:
  time: O(8! + q)
  space: O(8!)
  why: The search meets each reachable tray once and tries at most three slides from it. Then each of the q questions is one look into the table.
method:
  name: One search from the goal
  spot:
    - A small thing changes step by step
    - All steps cost the same
    - Many starts share one goal
    - Each step can be undone
  steps:
    - Write each situation as a short text or number.
    - Put the goal into a queue with 0 steps.
    - Take situations from the front and add new ones at the end.
    - Answer each question from the table of steps.
  why: >-
    The queue hands out situations in the order of their distance from the goal. All with distance 1 come before all with distance 2, and so on. So when a situation is seen for the first time, no shorter way to it can exist. Since each slide can be undone, a way from the goal to a tray is also a way from the tray to the goal, with the same number of slides.
ways:
  - name: A new search for each tray
    time: O(8! × q)
    note: Fine for one tray, too slow for many.
  - name: One search from the goal
    time: O(8! + q)
    note: Short, and each question is answered at once.
  - name: Search from both ends
    time: O(√8!) in good cases
    note: Useful for one question on a larger tray, where no table fits.
tips:
  - Write down the neighbours of the eight places by hand. That is shorter and safer than working with rows and columns.
  - Mark a tray as seen when it goes into the queue, not when it comes out. Otherwise it can wait in the queue several times.
  - Exactly half of all orders can be reached. If your search finds 20,160 trays, your moves are most likely right.
twists:
  - change: The tray has 4 rows and 4 columns.
    then: There are far too many orders for a table. Use a search that is guided by a lower bound, such as the sum of the distances of all tiles.
  - change: Sliding tile k costs k.
    then: The steps have different prices now, so use Dijkstra from the goal.
  - change: You only need to know whether a tray can be repaired.
    then: Count the pairs of tiles in the wrong order, and add the row of the gap. Whether this number is odd or even decides.
practice:
  name: Sliding Puzzle
  url: https://leetcode.com/problems/sliding-puzzle/
bug:
  hints:
    - The samples only have trays that are very close to the finished picture.
    - From which end of the queue is the next tray taken?
  broken: const tray = queue.pop()!
  fixed: const tray = queue.shift()!
  why: The broken line takes the newest tray first. So the search runs far away along one long way and gives trays far too many slides, although a short way exists. Only when the oldest tray comes first do the trays come in the order of their distance.
---
On a long train ride, a child plays with a small puzzle. Seven square tiles with the numbers 1 to 7 lie in a tray with two rows and four columns. One place is free. A tile that lies directly beside, above or below the free place can slide into it.

The picture is right when the upper row shows 1, 2, 3, 4 and the lower row shows 5, 6, 7 and then the free place.

At each station, somebody mixes the tiles. They may even take tiles out and put them back in another order. For each tray, the child wants to know the fewest slides that put the picture right.

## Input

The first line has `q`, the number of trays. Each of the next `q` lines has eight numbers. The first four are the upper row and the last four are the lower row, both from left to right. The free place is written as `0`, and each number from 0 to 7 appears once.

## Output

Print one line for each tray, with the fewest slides. If no slides can put the picture right, print `-1`.

## Limits

- `1 ≤ q ≤ 100,000`
