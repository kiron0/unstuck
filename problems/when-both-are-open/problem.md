---
title: When both are open
level: medium
topic: two-pointers
added: 2026-12-30T17:30:00+06:00
summary: A library and a café each have a list of opening times. Find all times when both of them are open.
time: 1
memory: 256
samples: 2
notes:
  - The first opening times share the minutes from 3 to 5. The second time of the library is shared with two times of the café.
  - The library closes at the same moment when the café opens. So there is no time when both are open.
hints:
  - Take one opening time of each place. When do they share some time, and what are the start and the end of the shared part?
  - Look at the first time of each list. One of them ends earlier. Can this one share anything with a later time of the other list?
  - After comparing two times, the one that ends first is finished. Move on only in its list. So each step finishes one time, and you never go back.
quiz:
  options: [heaps, union-find, dynamic-programming]
  tell: >-
    Two lists are already in order, and you compare them with each other. One marker for each list is enough if you know which one to move.
thinking:
  limits: >-
    Both lists can have 100,000 times. Comparing each time of one list with each of the other makes 10,000,000,000 pairs, which is too many. The lists are sorted, so one walk should do.
  slow: >-
    Compare all pairs, collect the shared parts and sort them. This is right and works for lists with a few thousand times.
  pattern: >-
    In sorted lists, an early time can only meet early times of the other list. After the earlier end has passed, that time will never be needed again.
  build: >-
    Put one marker at the start of each list. The shared part of the two marked times begins at the later start and ends at the earlier end. If it has a length, write it down. Then move the marker of the time that ends earlier. Stop when one list is finished.
  corners: >-
    If one place closes when the other one opens, they share no time. If both times end together, either marker can move, and the other one follows in the next step. There may be no shared time at all.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: Each step moves one marker forwards, so there are fewer than n + m steps.
method:
  name: Walk two sorted lists, drop the earlier end
  spot:
    - Two lists of stretches in time order
    - Stretches of one list never overlap
    - You need what they share
  steps:
    - Mark the first stretch of each list.
    - Take the later start and the earlier end as the shared part.
    - Keep it if the start is before the end.
    - Move on in the list whose stretch ends first.
  why: >-
    Suppose that the marked time of the library ends first. All later times of the café begin after the marked time of the café has ended, so also after the marked time of the library has ended. They cannot share anything with it. So the library's time is compared with everything that it can meet, and it can be dropped. The same holds the other way round. So no shared part is missed. The shared parts also come out in the right order, because the markers only move forwards.
ways:
  - name: Compare all pairs
    time: O(n × m)
    note: Good for testing. Sort the shared parts at the end.
  - name: Put all openings and closings into one sorted list
    time: O((n + m) log (n + m))
    note: Count how many places are open. It also works for more than two places.
  - name: Two markers
    time: O(n + m)
    note: The fastest way, because both lists are sorted already.
tips:
  - "Learn the two small formulas by heart: the shared part goes from the larger start to the smaller end."
  - Decide early whether an end belongs to the stretch or not. This one question decides between < and <=.
  - When two markers walk through lists, ask which of the two items can never be used again. That one moves.
twists:
  - change: Find the times when at least one of the two is open.
    then: Merge both lists by their starts and join times that touch or overlap.
  - change: Find the times when the library is open and the café is closed.
    then: Turn the list of the café around, so that it has the closed times, and share these with the library.
  - change: There are many places, and all of them must be open.
    then: Share the first two lists, then share the result with the third one, and so on.
practice:
  name: Interval List Intersections
  url: https://leetcode.com/problems/interval-list-intersections/
bug:
  hints:
    - In the samples, the time that starts earlier also ends earlier or is not needed again.
    - The library is open all day, and the café opens three times. What happens after the first shared time?
  broken: 'if (library[i][0] < cafe[j][0]) i++'
  fixed: 'if (library[i][1] < cafe[j][1]) i++'
  why: The broken line drops the time that starts first. But a long time can start early and still be open when the next time of the other list begins. Only the time that ends first is finished.
---
You like to borrow a book in the library and then read it in the café next door. For this, both of them should be open.

The library has `n` opening times and the café has `m`. Each one goes from a minute `a` to a minute `b`. In both lists, the times are in order, and between two times, there is always a break.

Find all times when both places are open. A single moment does not count. So if one of them closes exactly when the other one opens, there is no time together.

## Input

The first line has `n` and `m`. Each of the next `n` lines has two numbers `a` and `b`, one opening time of the library. Then `m` lines follow in the same way for the café.

## Output

Print the number of times when both places are open. Then print each of these times on its own line, with its start and its end, in order.

## Limits

- `1 ≤ n, m ≤ 100,000`
- `0 ≤ a < b ≤ 1,000,000,000`
- each opening time begins after the one before has ended
