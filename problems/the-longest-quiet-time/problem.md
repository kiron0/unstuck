---
title: The longest quiet time
level: easy
topic: greedy
added: 2026-12-30T12:20:00+06:00
summary: Machines on a building site run at known times. How long is it loud in total, and how long is the longest break?
time: 3
memory: 256
samples: 2
notes:
  - It is loud from 2 to 9 and from 12 to 14, so for 9 minutes in total. The break between them lasts 3 minutes.
  - The second machine starts at the moment when the first one stops, so there is no break.
hints:
  - The machines are given in any order. In which order would it be easy to follow the day?
  - Sort them by their start. Then walk through the day and remember only one thing, which is the moment until which it is loud so far.
  - If the next machine starts after this moment, there is a break. If not, it can only make the loud time longer, and only if it stops later than all machines before it.
quiz:
  options: [hashing, backtracking, bitmask-dp]
  tell: >-
    Stretches of time overlap, and after sorting them by their start, one walk with one remembered value is enough.
thinking:
  limits: >-
    There are up to 200,000 machines, so comparing all pairs is too slow. The times go up to a billion, so a list with one entry for each minute is too large.
  slow: >-
    Mark each loud minute in a long list, and then count. That is fine for one day, but not for a billion minutes.
  pattern: >-
    Sorted by start, the stretches come in the right order. Those that overlap or touch follow each other directly and grow together to one longer stretch.
  build: >-
    Sort by the start. Let end be the latest stop so far, and begin with the first start. For each machine, the time from end to its start is a break if it is above zero. Keep the longest one. Then add the part of this machine that lies after end to the loud time, and move end if the machine stops later.
  corners: >-
    A short machine can run completely inside a longer one. Then end must not go back. Machines can touch without a break. If there is only one machine, the longest break is 0. The time before the first machine and after the last one does not count.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting is the slow part. The walk after it looks at each machine once.
method:
  name: Sort by start and remember the latest end
  spot:
    - Many stretches on one line
    - They can overlap, touch or contain each other
    - You need their union or the gaps between them
  steps:
    - Sort by the start.
    - Keep the latest end so far.
    - A start after this end opens a gap.
    - Never let the end go back.
  why: >-
    When you look at a machine, all machines that start earlier have been seen. If it starts after the latest end so far, nothing runs between that end and its start, because every later machine starts even later. So this is a real break. If it starts before that end, there is no break in front of it, since the machine with the latest end is still running. It then adds exactly the part after the latest end, and this part has not been counted before. So each loud minute is counted once.
ways:
  - name: List with all minutes
    time: O(n × T)
    note: T is the length of the day. It is easy, but only good for small times.
  - name: Sort by start
    time: O(n log n)
    note: Works for all times, also with fractions.
  - name: Events for start and stop
    time: O(n log n)
    note: Count how many machines run at each moment. It is a little longer, but it also tells you how many run at the same time.
tips:
  - Use the larger of both ends and not simply the end of the last machine. This is the most common mistake with stretches.
  - Decide early whether touching stretches belong together. Here they do, because a break of length zero is no break.
  - If you want to print the loud stretches, start a new one whenever there is a gap.
twists:
  - change: A break only counts if at most one machine is running.
    then: Use events for start and stop, and count the running machines.
  - change: New machines are added during the day.
    then: Keep the loud stretches in a sorted set and join the new one with those that it touches.
  - change: You may turn off one machine to get a longer break.
    then: For each moment, you need to know whether exactly one machine is running and which one. Then try each machine.
practice:
  name: Merge Intervals
  url: https://leetcode.com/problems/merge-intervals/
bug:
  hints:
    - In the samples, no machine runs completely during the time of another one.
    - A big machine runs from 1 to 10, a small one from 2 to 3, and the next one starts at 12. How long is the break?
  broken: 'end = to'
  fixed: 'end = Math.max(end, to)'
  why: The broken line forgets the big machine as soon as a smaller one stops. Then the loud time seems to end too early.
---
There is a building site next to your home. Today, `n` machines are used there. You know for each one from which minute to which minute it runs. While at least one machine is running, it is loud.

You want to know how bad the day will be. For how many minutes is it loud? And you want to take a nap between the first and the last noise of the day. How long is the longest break without any machine?

## Input

The first line has `n`. Each of the next `n` lines has two numbers `a` and `b`, which means that a machine runs from minute `a` to minute `b`.

## Output

Print the total loud time, and the length of the longest break between the first start and the last stop. If there is no break, print `0` for it.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ a < b ≤ 1,000,000,000`
