---
title: Boats before the lock
level: medium
topic: greedy
added: 2026-12-31T13:21:00+06:00
summary: Boats on a narrow canal cannot overtake, so fast ones get stuck behind slow ones. In how many groups do they arrive?
time: 2
memory: 256
samples: 2
notes:
  - The first boat needs 5 minutes, and the boat behind it would need only 2, so it catches up. The boat at 20 metres needs 10 minutes and never catches them. The last boat gets stuck behind it.
  - The boat at 4 metres needs 4 minutes. Both other boats are faster and catch up before the lock.
hints:
  - Start with the boat that is closest to the lock. Can any other boat ever slow it down?
  - No, so it arrives after its distance divided by its speed. Now look at the next boat. When does it catch up, and when does it stay alone in front of the others?
  - If it would arrive at the same time or earlier, it joins the group in front. Otherwise it leads a new group. So go from near to far, and only remember the arrival time of the current group.
quiz:
  options: [heaps, two-pointers, binary-search]
  tell: >-
    Each boat is influenced only by those in front of it. In the right order, one remembered value is enough to decide about each boat for good.
thinking:
  limits: >-
    There are up to 200,000 boats, so sorting them is fine, but comparing each pair takes up to 20,000,000,000 steps. Playing the trip minute by minute does not help either, because boats can meet at any moment in between.
  slow: >-
    A boat leads a group exactly if every boat in front of it would arrive strictly earlier. Check this for each boat against all boats that are closer to the lock.
  pattern: >-
    You do not need to know where or when two boats meet. It is enough to know if they arrive at the lock together. And a group always arrives at the time of its first boat, because this one is never held up.
  build: >-
    Sort the boats by their distance. Go from near to far, and keep the first boat of the current group. If a boat needs more time than this one, it can never catch up, so it starts a new group. Otherwise it joins. To compare the times without rounding, compare distance × other speed on both sides.
  corners: >-
    Two boats that meet exactly at the lock count as one group, so compare with care. Dividing gives rounded numbers, and then equal times may look different. The products are at most 1,000,000,000,000, which is too large for 32 bits. Always compare with the first boat of the group and not with the boat directly in front.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes the most time. After that, each boat needs one comparison.
method:
  name: From the front, remember the slowest arrival
  spot:
    - Nobody can overtake
    - Only those in front can hold somebody up
    - Only the time at the goal counts, not the way there
  steps:
    - Sort by the distance to the goal.
    - Compute the free arrival time of each one.
    - Compare it with the arrival of the group in front.
    - Join the group, or lead a new one.
  why: >-
    The first boat of a group moves freely, so it arrives at its own time t. A boat behind it cannot arrive before t. If its free time is at most t, it catches up on the way or at the lock, whatever happens in between, because it could only have been slowed down by boats of the same group, and these also arrive at t. If its free time is larger than t, the group in front is always out of reach, so the boat is never held up and leads a new group. So each decision is final, and it needs only t.
ways:
  - name: Check all boats in front
    time: O(n²)
    note: A boat leads a group if all boats in front need less time. Good for testing.
  - name: Stack of groups
    time: O(n log n)
    note: Put each arrival time on a stack, and take it off if the group in front is slower. This gives the same answer, but you never look below the top.
  - name: One value on the way back
    time: O(n log n)
    note: Only the arrival of the last group is needed, so one remembered boat replaces the stack.
tips:
  - Compare fractions by multiplying crosswise. As long as the products fit, there is no rounding at all.
  - Ask what really has to be known. Here the meeting points look important, but nobody asks for them.
  - Test your code with two boats that arrive at exactly the same time, such as 6 metres at speed 2 and 9 metres at speed 3.
twists:
  - change: Boats that meet exactly at the lock count as separate groups.
    then: A boat with the same time now starts a new group. Only the comparison changes.
  - change: The canal is a ring without an end.
    then: After long enough, all boats go as fast as the slowest one, so the question changes to when this happens.
  - change: For each boat, print the moment at which it catches the boat in front.
    then: Now you need a real stack, because the boat in front may already have been slowed down by another one before that.
practice:
  name: Car Fleet
  url: https://leetcode.com/problems/car-fleet/
bug:
  hints:
    - In the samples, no two boats arrive at exactly the same moment.
    - One boat needs 6 / 2 minutes and another one 9 / 3 minutes. What should happen?
  broken: 'if (distance * leader.speed >= leader.distance * speed) {'
  fixed: 'if (distance * leader.speed > leader.distance * speed) {'
  why: With the broken line, a boat that reaches the others exactly at the lock starts a new group. The story says that these boats arrive together.
---
A narrow canal leads straight to a lock. `n` boats are on their way to it, and all of them started at the same moment.

Each boat has its own distance to the lock and its own speed. But the canal is too narrow to overtake. When a faster boat catches up with a slower one, it stays right behind it and goes at the same speed from then on.

Boats that arrive at the lock at the same moment go through it as one group. This is also true for boats that meet exactly at the lock.

The lock keeper wants to know how often the lock has to be opened, and how large the lock must be.

## Input

The first line has `n`. Each of the next `n` lines has the distance of a boat to the lock in metres and its speed in metres per minute. The boats can be in any order. No two boats have the same distance.

## Output

Print two numbers on one line, the number of groups and the number of boats in the largest group.

## Limits

- `1 ≤ n ≤ 200,000`
- distances and speeds are whole numbers from `1` to `1,000,000`
