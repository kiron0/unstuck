---
title: The number at the exit
level: hard
topic: bits
added: 2026-12-31T18:24:00+06:00
summary: Each door flips some digits of a display. Walk as you like, and leave the maze with the smallest possible number.
time: 3
memory: 256
samples: 2
notes:
  - The direct way through room 2 gives 6 and then 6 flipped by 3, which is 5. If you walk once around the ring of the rooms 2, 3 and 4 before that, the display is flipped by 4 as well. Then you leave with 1.
  - There is no ring, and going back through a door undoes it. So it is always 5 flipped by 9, which is 12.
hints:
  - What happens if you go through a door and come back at once? So what do the ways between two rooms really differ in?
  - Take any way to the exit. Now walk from it to some ring, once around, and back in the same way. Which number does this add to the display?
  - Only the number of the ring counts, since the way there and back cancels out. So find any way to the exit and one ring for each door that is not on a tree of your walk. Then make the number of your way as small as possible by flipping it with the numbers of some rings. For this, sort the ring numbers by their highest digit.
quiz:
  options: [shortest-paths, union-find, dynamic-programming]
  tell: >-
    Flipping twice changes nothing, so lengths do not matter at all. Only rings change the result, and any mix of them is possible. This is a task about a small set of binary numbers.
thinking:
  limits: >-
    There are up to 100,000 rooms and 200,000 doors, and the display has 30 binary digits. A search over all pairs of a room and a number is far too large. One walk through the maze and some work with at most 30 stored numbers is fine.
  slow: >-
    Search over all pairs of a room and a number on the display. This works if the numbers are below 100 or so, and there are only a few rooms.
  pattern: >-
    Everything you do twice disappears. So a walk is one simple way to the exit plus some rings, in any mix. This turns a task about walks into a task about numbers. You have a start number and a list of numbers, and you may flip with any of them.
  build: >-
    Walk through the maze from room 1 in any order, and note for each room the display on arrival. Each door that leads to a room that you know already closes a ring. Its number is the two notes flipped with each other and with the door. Put each ring number into a small collection that has at most one number for each highest digit. At the end, take the note of the exit. Go through the collection from the highest digit down, and flip whenever this makes the number smaller.
  corners: >-
    There can be several doors between the same two rooms, and each pair of them is a ring. The collection must be used from the highest digit down. The answer can be 0. Walk with a list and not with a recursion, because the maze can be one long line.
complexity:
  time: O(n + m × 30)
  space: O(n + m)
  why: The walk uses each door twice. Each ring number is flipped at most 30 times until it is stored or becomes 0.
method:
  name: One way plus any mix of rings
  spot:
    - Values are joined by flipping binary digits (XOR)
    - You may walk through links as often as you like
    - The best result matters, not the length
  steps:
    - Note a value for each place on one walk.
    - Each other link gives the value of a ring.
    - Keep a basis with one value for each highest digit.
    - Make the value of the goal smaller, from the top digit down.
  why: >-
    Take any walk from room 1 to the exit. Replace each door on it by the way in your tree between its two rooms, flipped with the ring number of this door. The ways in the tree add up to the way from room 1 to the exit, because all other parts appear twice. So the walk gives the note of the exit, flipped with some ring numbers. The other way round, each mix can be reached, since you can go to a ring, around it and back. Now to the smallest number. Every mix of ring numbers can be made from the basis too. At a highest digit, only one number of the basis can still change this digit without touching higher ones. A 0 there is always better than anything that comes later, so flipping exactly when the number gets smaller is right.
ways:
  - name: Search over rooms and numbers
    time: O((n + m) × 2^d)
    note: Right for d binary digits, but only useful for very few digits. Good for testing.
  - name: Try all mixes of the basis
    time: O(m × 30 + 2^30)
    note: The basis has at most 30 numbers, so this is a finite search, but it takes too long.
  - name: Basis from the top digit down
    time: O(m × 30)
    note: At most 30 decisions, and each one is final.
tips:
  - With XOR, doing something twice is the same as not doing it. Look for everything in the task that cancels out.
  - One walk is enough to get a full set of rings. Each door outside of the tree gives one, and all other rings are mixes of these.
  - Store the numbers of a basis by their highest digit. Then adding a number, making one smaller and making one larger are the same short loop.
twists:
  - change: You want the largest number at the exit.
    then: Use the same basis, and flip whenever this makes the number larger.
  - change: There are many questions with different start and exit rooms.
    then: Start with the notes of both rooms flipped with each other. The basis stays the same.
  - change: Doors appear and disappear.
    then: Split the time into halves, as for networks with changing links, and copy the basis on the way down.
practice:
  name: Shortest Path Problem?
  url: https://codeforces.com/problemset/problem/845/G
bug:
  hints:
    - In the samples, there is at most one ring.
    - There are ring numbers 1 and 3, and the number at the exit is 2. What do you get if you try 1 first and then 3?
  broken: 'for (const ring of basis) {'
  fixed: 'for (const ring of basis.reverse()) {'
  why: The broken loop starts with the lowest digit. A later flip with a larger number can change the lower digits again, and then the early decision was wrong.
---
A maze has `n` rooms and `m` doors between them. You can get from each room to every other one. You start in room `1` with a small display that shows `0`, and the exit is in room `n`.

Each door has a number. The display works with binary digits. When you go through a door, all binary digits of the display are flipped where the number of the door has a `1`. For example, if the display shows `6`, which is `110`, and the door has the number `3`, which is `011`, then it shows `5` after that, which is `101`.

Doors work in both directions, and you can go through them as often as you like. The display changes every time. You may also pass the exit and come back later.

What is the smallest number that the display can show when you leave the maze?

## Input

The first line has `n` and `m`. Each of the next `m` lines has three numbers `a`, `b` and `w`, a door with the number `w` between the rooms `a` and `b`. There can be several doors between the same two rooms.

## Output

Print the smallest possible number on the display.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ m ≤ 200,000`
- `1 ≤ a, b ≤ n`, and `a` and `b` are different
- `0 ≤ w ≤ 1,000,000,000`
