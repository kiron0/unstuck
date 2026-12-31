---
title: The longest chain of lights
level: hard
topic: queues
added: 2027-01-01T04:20:00+06:00
summary: Lights run down one mast, along the ground and up another one. The ground part has a limit. How long can it get?
time: 2
memory: 256
samples: 2
notes:
  - Take the masts at 3 and 7. The lights go 6 down, 4 along the ground and 5 up. The masts at 1 and 3 give only 10.
  - The two masts are 9 apart, but only 5 are allowed.
hints:
  - Fix the right mast j. The length is h(j) + h(i) + x(j) - x(i). Which part of it depends on the left mast i?
  - Only h(i) - x(i) depends on i. So you need the largest h(i) - x(i) among the masts that are at most k behind mast j. This group moves along with j.
  - Keep a queue of useful left masts. A mast is useless if a later one has at least the same h - x. Remove masts at the front that are too far away. Then the front is the best one.
quiz:
  options: [two-pointers, heaps, segment-trees]
  tell: >-
    After splitting the formula, you need the largest value of a window that only moves to the right. A queue in which the values fall gives it at once.
thinking:
  limits: >-
    There are up to 200,000 masts, so there can be 20,000,000,000 pairs. For each right mast, you must find the best left one without going through all of them.
  slow: >-
    For each right mast, walk back to all masts that are at most k away, and compute the length.
  pattern: >-
    The formula falls into two parts, one for each mast. For the left mast, only the number h - x counts, and it never changes. So the question is only for the largest number in a moving window.
  build: >-
    Go through the masts from left to right. First, drop masts from the front of the queue while they are more than k away. If the queue is not empty, combine the current mast with the front. Then drop masts from the back while their h - x is not larger than the new one, and put the current mast at the back.
  corners: >-
    If no two masts are close enough, print -1. A mast cannot be its own partner, so put it into the queue only after the check. A distance of exactly k is allowed. A height of 0 is possible.
complexity:
  time: O(n)
  space: O(n)
  why: Each mast enters the queue once and leaves it at most once.
method:
  name: Split the formula and keep a falling queue
  spot:
    - The best pair, with a formula of two parts
    - The partner must lie within a certain distance
    - The items are sorted by place
  steps:
    - Fix the right item, and collect all parts of the left one.
    - Drop left items that are too far away, at the front.
    - The front is the best partner.
    - Drop weaker items at the back before you add the new one.
  why: >-
    Suppose that mast b comes after mast a, and h - x of b is at least as large as that of a. Every later right mast that can reach a can also reach b, because b is closer. With b, the result is at least as good. So a will never be needed again, and it can go. After this, the numbers in the queue fall from front to back, and the places rise. That is why the masts that get too far away are always at the front, and the best mast is at the front as well. Every right mast is combined with its best left mast, so the best pair is found.
ways:
  - name: All pairs
    time: O(n²)
    note: Good for testing.
  - name: Heap
    time: O(n × log n)
    note: Keep the left masts in a heap with the largest h - x on top. Remove the top only while it is too far away.
  - name: Falling queue
    time: O(n)
    note: Each mast is touched only a few times.
tips:
  - When a formula has two items in it, sort its parts by item. Often a single number per item is left.
  - A queue in a plain list with a front index is enough. You do not need to delete anything at the front.
  - Several masts can get too far away in the same step, so use a loop for this.
twists:
  - change: The ground part must be at least k.
    then: Then masts only come in and never leave. One number for the best left mast is enough.
  - change: The masts are not sorted.
    then: Sort them by place first. The length does not depend on the order in the input.
  - change: You want the shortest chain between two masts.
    then: Look for the smallest h - x in the same window. Use a queue in which the values rise, and drop larger ones at the back.
practice:
  name: Max Value of Equation
  url: https://leetcode.com/problems/max-value-of-equation/
bug:
  hints:
    - In the samples, at most one mast gets too far away in each step.
    - Put two masts close together and the third one very far away. How many masts must leave the queue then?
  broken: 'if (front < queue.length && places[i] - places[queue[front]] > k) front++'
  fixed: 'while (front < queue.length && places[i] - places[queue[front]] > k) front++'
  why: The broken line removes only one mast. If the next one in the queue is too far away as well, it stays at the front and is used by mistake.
---
On the promenade, `n` masts stand in a row. You know the place and the height of each mast.

For the summer party, you hang up one chain of lights with two masts. It begins at the top of the first mast, runs straight down to the ground, then along the ground to the second mast, and up to its top. The chain uses two different masts, and other masts between them do not matter.

People walk on the promenade, so the part on the ground must not be longer than `k`.

How long can the chain of lights be at most?

## Input

The first line has `n` and `k`. Each of the next `n` lines has two numbers, the place and the height of a mast. The masts are sorted by place, and no two masts have the same place.

## Output

Print the largest possible length, or `-1` if no two masts are close enough.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ k ≤ 1,000,000,000`
- each place and each height is from `0` to `1,000,000,000`
