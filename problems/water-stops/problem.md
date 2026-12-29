---
title: Water stops
level: medium
topic: linked-lists
added: 2026-12-29T05:15:00+06:00
summary: Water stops are set up along a race track, one by one. After each one, find the longest dry stretch.
time: 2
memory: 256
samples: 2
notes:
  - After the first stop, the dry stretches are 4 and 8. The second stop cuts the 8 into two stretches of 4, so now there are three of them. The third one cuts the first of these in half.
  - The second stop cuts the stretch of 7 into 3 and 4.
hints:
  - A new stop cuts one stretch into two. If this was the longest one, you have to find the next longest. What makes this hard?
  - Now watch the day in reverse. All stops are there at first, and they are taken away one by one. What happens to the longest stretch then?
  - It can only grow. When a stop is taken away, its two stretches become one. You only need to know the neighbour on each side, and a list with links in both directions gives you both at once.
quiz:
  options: [stacks, two-pointers, greedy]
  tell: >-
    Items leave one by one from the middle of an order, and you always need the two neighbours of the one that leaves. Links in both directions do exactly this in one step.
thinking:
  limits: >-
    200,000 stops, and an answer after each one. If you go through all stretches each time, that makes about 20 billion steps. You need an answer in a few steps.
  slow: >-
    After each new stop, sort all positions and look at every gap. Almost all gaps are the same as before, so nearly all of this work is repeated.
  pattern: >-
    Adding a stop can destroy the longest stretch, and then a new search begins. Taking a stop away never destroys the longest stretch, except by making a longer one. So the problem is easy in reverse. All stops are known in advance, so you are free to start at the end.
  build: >-
    Sort all stops and connect each one with its neighbours, with the start and the finish at the ends. Go through all gaps once, for the longest one and how often it appears. Then go through the stops from the last to the first. Write down the answer, connect the two neighbours with each other, and look at the new gap between them.
  corners: >-
    Write down the answer before you take the stop away. The start and the finish also limit stretches, so they belong in the list. When a new gap is as long as the longest one, the count goes up. When it is longer, the count starts again at one.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes the most time. After that, each stop is taken away in a few steps.
method:
  name: Run it backwards
  spot:
    - All changes are known before the first answer is needed
    - Adding is hard, but taking away is easy, or the other way round
    - You need the neighbours of items in the middle
  steps:
    - Build the state after the last change.
    - Go through the changes from the last to the first.
    - Write down the answer, and then undo the change.
    - Print all answers in the right order.
  why: >-
    When a stop is taken away, the new gap is longer than both gaps that disappear. If one of them was the longest, the new one is now the longest alone, so the count is one. If none of them was, the old value and its count stay right, and only the new gap has to be compared. So nothing is ever searched for again.
ways:
  - name: Look at every gap after each stop
    time: O(n²)
    note: With inserting into a sorted list. Up to about 5,000 stops.
  - name: A sorted set of stops and a sorted set of gaps
    time: O(n log n)
    note: Works forwards, when the stops are not known in advance. Easy in C++, but TypeScript has no sorted set.
  - name: Backwards with links
    time: O(n log n)
    note: Only arrays are needed, and after sorting everything is linear.
tips:
  - If all questions are known, ask yourself whether the reverse order is easier. It is allowed more often than people think.
  - Put a fixed item at both ends of a linked list. Then no item has a missing neighbour.
  - Two arrays, one for the previous item and one for the next, are a complete linked list.
twists:
  - change: The stops are not known in advance
    then: Keep the stops in a sorted set, and the gaps in a second one with counts. Each new stop removes one gap and adds two.
  - change: Stops are added and also taken away
    then: Neither direction is easy any more. Use the two sorted sets, or a segment tree over all positions.
  - change: The track is a circle
    then: Connect the last stop with the first one. The first stop then makes one gap as long as the whole circle.
practice:
  name: Traffic Lights
  url: https://cses.fi/problemset/task/1163
bug:
  hints:
    - In the first sample, the stops at 2 and 8 are taken away first, and they are not neighbours.
    - When a stop leaves, two links have to change. Do both point to the right item?
  broken: 'previous[before] = after'
  fixed: 'previous[after] = before'
  why: The right neighbour still points to the stop that was taken away. As soon as this neighbour is taken away too, the gap starts at a stop that no longer exists.
---
A race track is a straight line with a length of `l` metres, from the start at `0` to the finish at `l`. Before the race, `n` water stops are set up, one after another, each at a different place between the start and the finish.

A dry stretch is a part of the track between two neighbouring stops. The parts from the start to the first stop and from the last stop to the finish count as well.

After each new stop, the organiser wants to know how long the longest dry stretch is, and how many stretches have this length.

## Input

The first line has `l` and `n`. The second line has the places of the stops, in the order in which they are set up.

## Output

Print `n` lines. Line `i` has the length of the longest dry stretch after the first `i` stops, and the number of stretches with this length.

## Limits

- `2 ≤ l ≤ 1,000,000,000`
- `1 ≤ n ≤ 200,000` and `n < l`
- All places are different, and each one is between `1` and `l - 1`
