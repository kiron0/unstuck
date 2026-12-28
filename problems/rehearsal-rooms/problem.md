---
title: Rehearsal rooms
level: medium
topic: heaps
added: 2026-12-28T23:13:00+06:00
summary: Every band takes the free room with the lowest number. Find the room of each band.
time: 2
memory: 256
samples: 2
notes:
  - The first two bands overlap. When the third band comes in minute 5, room 1 is free again. The fourth band finds rooms 1 and 2 in use.
  - Both bands arrive in the same minute, and the one that is first in the list goes first.
hints:
  - Handle the bands in the order in which they arrive. What must you know about the rooms at that moment?
  - Before a band enters, some rooms may have become free. Which room becomes free first, and do you have to look at all of them?
  - Keep two heaps. One has the rooms in use, with the earliest end on top. The other has the free rooms, with the lowest number on top. Move rooms from the first to the second before each band.
quiz:
  options: [greedy, queues, binary-search]
  tell: >-
    Again and again you need the smallest of a changing group: the next room that becomes free, and the free room with the lowest number. These are two groups with two orders, so you need two heaps.
thinking:
  limits: >-
    200,000 bands, and in the worst case as many rooms. Sorting is fine. Looking at every room for every band takes 40 billion steps. Each band may cost about `log n`.
  slow: >-
    For each band, go through the rooms from number 1 on and take the first free one. When most rooms are in use, you ask each of them again, although hardly anything has changed since the last band.
  pattern: >-
    A room changes only twice: when a band enters and when it leaves. In between, nobody has to look at it. Of all rooms in use, only the one with the earliest end can become free next. Of all free rooms, only the one with the lowest number is of interest. Two questions for a smallest item mean two heaps.
  build: >-
    Sort the bands by arrival. Before a band enters, move every room whose band has left from the busy heap to the free heap. Then take the lowest number from the free heap, or open a new room if it is empty. Put the room into the busy heap with the end of this band.
  corners: >-
    A band stays until the end of its last minute. So a room is free only for a band that arrives later than that. Several rooms can become free at once, so moving them is a loop. The answers belong in the order of the input, not in the order of arrival.
complexity:
  time: O(n log n)
  space: O(n)
  why: One sort, and each band causes at most two pushes and two pops.
method:
  name: A heap for each question
  spot:
    - Things start and end at different times
    - At each start you need the best thing that is free
    - Everything is known in advance, or arrives in order of time
  steps:
    - Sort the events by their start.
    - Keep what is in use in a heap, with the earliest end on top.
    - Before each start, move everything that has ended into a second heap, ordered by what you like best.
    - Take the top of the second heap, or something new if it is empty.
  why: >-
    The loop before each band moves exactly the rooms that have become free, because the busy heap shows the earliest end first. So the free heap holds all free rooms, and its top is the lowest number. A new room is opened only when all others are in use at the same moment. That many bands overlap then, so no plan could do with fewer rooms.
ways:
  - name: Ask every room
    time: O(n²)
    note: Up to about 20,000 bands.
  - name: Two heaps
    time: O(n log n)
    note: Any number of rooms.
  - name: Sort all arrivals and departures together
    time: O(n log n)
    note: Enough if you only want the number of rooms. A counter goes up and down.
tips:
  - Decide first whether a room can be used again in the same minute. Then write `<` or `<=`, and test exactly that case.
  - You can put the end and the number of a room into one number, as long as it stays exact.
  - Sort the numbers of the bands, not the bands themselves. Then you know where each answer belongs.
twists:
  - change: Only the number of rooms matters
    then: One heap with the ends is enough, or a counter over sorted arrivals and departures.
  - change: There are only `k` rooms, and bands wait for a free one
    then: When the free heap is empty, take the room with the earliest end, and start the band at that time.
  - change: As many bands as possible in a single room
    then: No heap is needed. Sort by the end, and take each band that fits.
practice:
  name: Room Allocation
  url: https://cses.fi/problemset/task/1164
bug:
  hints:
    - In the samples, no band arrives in the very minute in which another one leaves. Try that.
    - A band stays until the end of its last minute. Is the room free in that minute?
  broken: while (busy.length && Math.floor(busy[0] / size) <= from) push(free, pop(busy) % size)
  fixed: while (busy.length && Math.floor(busy[0] / size) < from) push(free, pop(busy) % size)
  why: With `<=`, a room counts as free in the last minute of its band. Then two bands would be in the same room in that minute.
---
A music school has a long hall with rehearsal rooms, numbered `1`, `2`, `3` and so on. There are always enough of them.

`n` bands come today. Band `i` arrives at the start of minute `a` and plays until the end of minute `b`. When a band arrives, it takes the free room with the **lowest number**. If several bands arrive in the same minute, the one that comes first in the list chooses first.

Find the room of each band.

## Input

The first line has `n`. Each of the next `n` lines has `a` and `b` for one band.

## Output

Print `n` numbers on one line, the room of each band in the order of the input.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ a ≤ b ≤ 1,000,000,000`
