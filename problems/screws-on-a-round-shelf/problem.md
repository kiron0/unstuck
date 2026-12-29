---
title: Screws on a round shelf
level: medium
topic: binary-search
added: 2026-12-30T04:20:00+06:00
summary: Screws stand in order on a round shelf, but somebody has turned it. Where is the shortest one that is long enough?
time: 1
memory: 256
samples: 2
notes:
  - A screw of 25 is needed. The shortest one that is long enough has 30, and it is in box 1. For 5, box 4 has exactly the right one. No screw has 60 or more.
  - Both screws are long enough for the first wish, and 4 is the shorter one.
hints:
  - Write the lengths of a turned shelf next to each other. They rise, fall once, and then rise again. What can you say about the numbers before the fall, compared with the last number?
  - All numbers before the fall are larger than the last one. All numbers from the shortest on are not. So one look at the middle tells you on which side of the fall you are.
  - Find the shortest screw first. If you begin to count there and go around the ring, all lengths are in order, and you can halve the rest for each wish.
quiz:
  options: [stacks, dynamic-programming, tries]
  tell: >-
    There is an order, only its start has moved. One look at the middle can still rule out half of the places.
thinking:
  limits: >-
    There are up to 100,000 boxes and 100,000 wishes. Looking at all boxes for each wish takes ten billion steps.
  slow: >-
    For each wish, go through all boxes and remember the shortest screw that is long enough.
  pattern: >-
    The list has only one break. Find it once by halving, and then treat the ring as a normal sorted list that starts at this place.
  build: >-
    Compare the middle with the last box. If the middle is larger, the shortest screw is behind the middle, or else it is at the middle or before it. When one place is left, this is the start. For a wish, search the first number that is not too small in the order from the start. The box number i of this order is at the place start + i, and behind the end you go on at the front.
  corners: >-
    The shelf may not be turned at all, and then the start is the first box. There may be only one box. If even the longest screw is too short, the answer is 0. The answer is the place on the shelf, not the place in the order.
complexity:
  time: O(log n + q × log n)
  space: O(n)
  why: Each look at the middle halves the part that is left, about 17 times for 100,000 boxes. The start is only searched once.
method:
  name: Halve a turned list
  spot:
    - A sorted list was cut once, and its two parts have changed places
    - You need the smallest value, or the place of a value
    - All values are different
  steps:
    - Compare the middle with the last value to find the side of the break.
    - Halve until only the smallest value is left.
    - Count from there and around the end, as if the list were sorted.
    - Halve again for each question.
  why: >-
    The numbers from the shortest to the end of the list rise up to the last one, so none of them is larger than the last one. The numbers in front of the shortest one come from the end of the sorted order, so each of them is larger than the last one. So the question "is it larger than the last one?" is answered with yes for a first part of the list and with no for the rest. The first no is the shortest screw. This also holds if the shelf was not turned, because then there is no yes at all.
ways:
  - name: Look at all boxes
    time: O(n × q)
    note: Fine for a few thousand boxes and wishes.
  - name: Sort again with places
    time: O((n + q) × log n)
    note: Simple, but it throws away the order that is already there.
  - name: Find the start, then halve
    time: O((1 + q) × log n)
    note: Hardly any work before the first wish.
  - name: One search for both
    time: O(q × log n)
    note: One half of the list is always in order. Check if the wish lies in it, or else go to the other half. It is easy to make a mistake here.
tips:
  - Compare with the last value and not with the first one. Then the case without a turn needs no extra line.
  - Two short searches are easier to get right than one long search with many cases.
  - Test all turns of a list with three values. There are only three.
twists:
  - change: Some boxes have the same length.
    then: If the middle equals the last value, you do not know the side. Drop the last value and go on. In the worst case, this takes n steps.
  - change: How often was the shelf turned by one box?
    then: Count the boxes in front of the shortest screw. This number is the answer.
  - change: The lengths rise to a highest point and then fall.
    then: Compare the middle with its neighbour to find the highest point, and then search both sides.
practice:
  name: Search in Rotated Sorted Array
  url: https://leetcode.com/problems/search-in-rotated-sorted-array/
bug:
  hints:
    - In the samples, somebody has turned the shelf.
    - What happens if the first box has the shortest screw?
  broken: 'if (boxes[middle] >= boxes[0]) low = middle + 1'
  fixed: 'if (boxes[middle] > boxes[n - 1]) low = middle + 1'
  why: If the shelf is not turned, all numbers are at least as large as the first one. Then the broken line always goes to the right and takes the longest screw for the shortest.
---
In a small tool shop, there is a round shelf with `n` boxes. Each box has screws of one length, and all lengths are different. If you walk around the shelf from the right place, the lengths rise from box to box.

But the shelf can be turned, and somebody has done this. Now the box next to the door can have any length. The boxes have the numbers `1` to `n`, starting at the door.

People ask for screws. Each one needs a certain length. A longer screw is fine too, but it should be as short as possible. Which box do they need?

## Input

The first line has `n` and `q`, the number of boxes and the number of people. The second line has the lengths in the boxes `1` to `n`. The third line has the `q` lengths that people need.

## Output

For each person, print the number of the box, or `0` if all screws are too short.

## Limits

- `1 ≤ n, q ≤ 100,000`
- all lengths are from `1` to `1,000,000,000`
