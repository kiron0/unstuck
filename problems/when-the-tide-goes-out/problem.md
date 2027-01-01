---
title: When the tide goes out
level: hard
topic: shortest-paths
added: 2027-01-01T22:12:00+06:00
summary: Stones in the water become dry one by one, and you must jump every second. When do you reach the last one?
time: 2
memory: 256
samples: 2
notes:
  - You can be on the stone to the right at second 1. From there, you can land on the next stone at second 2, 4, 6 and so on. It is dry from second 4 on, so you jump back and forth once and land there at second 4. One second later, you are on the last stone.
  - Both stones next to the start are wet at second 1, and you cannot stand still. So you never get away from the start.
hints:
  - You cannot stand still, but you can jump back and forth between two stones. How many seconds does this take each time?
  - Suppose you stand on a stone at second t, and the next stone is dry at second d. What is the earliest second at which you can land on it?
  - Each stone has an earliest second, and it is never good to come later. So search like in a network of roads, where the length of a road depends on the time.
quiz:
  options: [graphs, dynamic-programming, greedy]
  tell: >-
    The time for a step depends on when you take it, but coming earlier is never a disadvantage. So the stones can be finished in the order of their time.
thinking:
  limits: >-
    There are up to 160,000 stones, and the times go up to 1,000,000. Going through all seconds for all stones is far too much. With a heap, each stone is finished once.
  slow: >-
    For each second, keep the set of all stones on which you could stand, and compute the set for the next second.
  pattern: >-
    Waiting is possible in pairs of seconds. So the arrival at the next stone is the first second that is late enough and has the right parity.
  build: >-
    If both stones next to the start are still wet at second 1, print -1. Otherwise, start with second 0 at the first stone. Take the stone with the earliest second from a heap. For each stone around it with the dry time d, the normal arrival is t + 1. If this is too early, you arrive at second d or d + 1, whichever has the same parity as t + 1. Put the new time into the heap if it is better.
  corners: >-
    Only the first jump can be impossible, because later there is always a stone to jump back to. At each stone, all possible seconds have the same parity. A stone that is dry already needs no waiting. Going back over the start is allowed.
complexity:
  time: O(s × log(s))
  space: O(s)
  why: Here s is the number of stones. Each one has at most 4 stones around it.
method:
  name: Earliest arrival when waiting comes in pairs
  spot:
    - Places open at certain times
    - You have to move in every step
    - The earliest arrival is asked
  steps:
    - Check if the first step is possible.
    - Compute the earliest arrival for one step.
    - Correct it for odd and even.
    - Finish the places in the order of their time.
  why: >-
    Colour the stones like a chessboard. Each jump changes the colour, so at each stone all possible seconds are odd or all are even. Suppose you are on a stone at second t and came from another stone, or have a dry one next to the start. Then you can jump there and back, and be here again at second t + 2, t + 4 and so on. So you can land on the next stone at each second t + 1, t + 3 and so on, as soon as it is dry. The earliest of these seconds is what the formula gives. If you came here later than t, you could not land there earlier. So it is right to finish the stone with the earliest time first, just as in the usual search for shortest ways.
ways:
  - name: Second by second
    time: O(s × largest time)
    note: Keep all possible stones for each second. Good for testing.
  - name: Guess the last second and check
    time: O(s × log(largest time))
    note: Going backwards from the end at a guessed second, each stone has a latest second. This works, but the heap is more direct.
  - name: Search with a heap
    time: O(s × log(s))
    note: Each stone is finished once, at its earliest second.
tips:
  - If you cannot wait in place, ask if you can walk back and forth. Then only odd or even is lost.
  - Shortest ways work with changing times too, as long as an earlier start never leads to a later arrival.
  - Look at the first step on its own. It is often the only one that can fail.
twists:
  - change: You can stand still.
    then: Then the arrival is the larger one of t + 1 and d, and no parity is needed.
  - change: The stones get wet again at a certain time.
    then: An earlier arrival is still not worse, but a stone can be closed for good. Skip it if the earliest second is too late.
  - change: You may jump over one stone.
    then: Such a jump may keep the colour. Then odd and even need their own earliest times for each stone.
practice:
  name: Minimum Time to Visit a Cell In a Grid
  url: https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid/
bug:
  hints:
    - In the samples, you always land on a stone at the very second when it becomes dry, or later without waiting.
    - You are on a stone at second 1, and the next one is dry at second 3. You can land at second 2 or 4. What does the broken code say?
  broken: 'const arrival = Math.max(time + 1, dry)'
  fixed: 'const arrival = Math.max(time + 1, dry + ((dry - time + 1) % 2))'
  why: You cannot wait for a single second, only for two. The broken line lets you land at a second with the wrong parity.
---
Stones lie in shallow water, in `h` rows with `w` stones each. The tide goes out, and the stones become dry one after the other. For each stone, you know the second from which on it is dry. Then it stays dry.

At second `0`, you stand on the first stone of the first row. In each second, you must jump to a stone to the left, to the right, above or below. You cannot stand still, because the stones are slippery. You may only land on a stone that is dry at the moment when you land. You may visit stones several times.

At which second can you be on the last stone of the last row for the first time?

## Input

The first line has `h` and `w`. Each of the next `h` lines has `w` numbers, the seconds from which the stones are dry. The first stone has the number `0`.

## Output

Print the earliest second, or `-1` if you can never get there.

## Limits

- `2 ≤ h, w ≤ 400`
- the seconds are from `0` to `1,000,000`
