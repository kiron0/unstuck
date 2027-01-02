---
title: Heaters for a long greenhouse
level: medium
topic: greedy
added: 2027-01-02T08:10:00+06:00
summary: Each heater warms a stretch to both sides. How few heaters keep the whole greenhouse warm?
time: 1
memory: 256
samples: 2
notes:
  - The heater at place 2 warms everything from 0 to 4, and the heater at place 5 warms from 3 to 7. Together, they reach from 0 to 7.
  - Nothing warms the part between place 2 and place 3.
hints:
  - Think of each heater as a stretch with a left and a right end. Place 0 must be warm. Which of the stretches that hold place 0 would you take?
  - Now everything up to some place is warm. Which heaters may come next, and which of them is the best one?
  - For each left end, only the heater that reaches farthest matters. Walk from the left to the right, and keep the farthest right end that you have seen. When do you have to switch on a new heater?
quiz:
  options: [binary-search, dynamic-programming, two-pointers]
  tell: >-
    A line must be covered with as few stretches as possible. Taking the one that reaches farthest is never worse than any other.
thinking:
  limits: >-
    There are up to 200,000 heaters. Checking all heaters for each choice takes up to n × n steps, so one walk along the greenhouse is the goal.
  slow: >-
    Try all sets of heaters, and check if each part is warm.
  pattern: >-
    Everything up to some place is warm already. The next heater must begin there or earlier, and it should reach as far as possible.
  build: >-
    For each place, write down how far a heater reaches whose stretch begins there. If a stretch begins before 0, write it down at 0. Now walk from place to place. Keep the farthest end of all stretches that have begun so far. Also keep the end of the warm part. When you come to this end, you need one more heater. If the farthest end is not larger, there is a gap, and the answer is -1. Otherwise, count one heater, and the warm part now goes up to the farthest end.
  corners: >-
    A stretch can go over both ends of the greenhouse. The space between two places must be warm too, so two stretches have to touch. A heater with range 0 warms only one point and never helps. The walk ends before place n, because nothing behind it has to be warm.
complexity:
  time: O(n)
  space: O(n)
  why: Each heater is written down once, and each place is visited once.
method:
  name: Always take the one that reaches farthest
  spot:
    - A line must be covered without gaps
    - Each item covers one stretch
    - As few items as possible
  steps:
    - Write each item as a stretch.
    - Keep the best reach for each start.
    - Walk and remember the farthest reach.
    - Take a new item only when you must.
  why: >-
    Suppose that everything up to place e is warm with the heaters chosen so far. In any complete plan, some heater must warm the part directly after e. Its stretch begins at e or earlier. The walk takes the heater with the farthest end of all these. So after this step, our warm part is at least as long as in the other plan with the same number of heaters. This is true for the first heater, and it stays true for each following one. So no other plan can finish with fewer heaters. And if no stretch that begins at e or earlier goes beyond e, the part after e can never be warm.
ways:
  - name: Try all sets
    time: O(2ⁿ × n)
    note: For up to about 15 heaters. Good for testing.
  - name: Table over the places
    time: O(n × r)
    note: For each place, keep the fewest heaters that warm everything up to it. This is fine if the ranges are short.
  - name: Walk with the farthest reach
    time: O(n)
    note: The stretches do not even have to be sorted.
tips:
  - To cover a line, take the stretch that starts early enough and ends last.
  - If places are small whole numbers, an array with the best end for each start replaces sorting.
  - Decide early if stretches may just touch. Here they may, because one point has no length.
twists:
  - change: Each heater has a price, and the sum should be as low as possible.
    then: The farthest reach is not the best any more. Use a table over the places with the cheapest price.
  - change: Each part must be warmed by two heaters.
    then: Then one reach is not enough. Keep the ends of the last two heaters.
  - change: The greenhouse is a ring.
    then: Start at different heaters and jump as far as possible. Doubling the jumps makes this fast.
practice:
  name: Minimum Number of Taps to Open to Water a Garden
  url: https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/
bug:
  hints:
    - In the samples, no heater warms anything to the left of the greenhouse.
    - Try a greenhouse with the length 3, and only the heater at place 1 has a range, and it is 3. Where does its stretch begin?
  broken: 'const from = i - range'
  fixed: 'const from = Math.max(0, i - range)'
  why: A stretch can begin before the greenhouse. The broken line writes it down at a negative place, and the walk never sees it.
---
A greenhouse has the form of a long line from place `0` to place `n`. At each whole number `i` from `0` to `n`, there is a heater with a range `r`. If it is on, it warms everything from `i - r` to `i + r`.

You want to save energy. Switch on as few heaters as possible, so that the whole greenhouse from `0` to `n` is warm. The space between two heaters must be warm too.

## Input

The first line has `n`. The second line has `n + 1` numbers, the ranges of the heaters at the places `0` to `n`.

## Output

Print the smallest number of heaters. If it is not possible to warm everything, print `-1`.

## Limits

- `1 ≤ n ≤ 200,000`
- each range is from `0` to `200,000`
