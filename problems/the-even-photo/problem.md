---
title: The even photo
level: hard
topic: heaps
added: 2026-12-29T13:17:00+06:00
summary: Each dance group sends one dancer to a photo. How close together can the heights of all of them be?
time: 3
memory: 256
samples: 2
notes:
  - The heights 1, 2 and 3 lie as close together as possible.
  - The heights 10, 12 and 18 fit into the range from 10 to 18. The heights 20, 12 and 18 fit into a range of the same size, but the first range begins lower.
hints:
  - Start with the shortest dancer of each group. Which dancer decides the lower end of the range, and which one the upper end?
  - To make the range smaller, you can only raise the lower end. So the shortest dancer on the photo must be replaced by the next taller one from the same group. Why does it not help to replace anybody else?
  - Keep one dancer of each group in a heap, with the shortest one on top. Also keep the largest height so far. In each step, note the range, take out the shortest one, and put in the next one from this group. Stop when a group has nobody left.
quiz:
  options: [geometry, number-theory, bits]
  tell: >-
    Again and again, you need the smallest of many values, and then it is replaced by a slightly larger one.
thinking:
  limits: >-
    There are up to 200,000 dancers in up to 50,000 groups. So each dancer can be handled once, but the smallest of 50,000 values must be found quickly.
  slow: >-
    Try each combination with one dancer from each group. With 20 groups of 2 dancers, that is already a million.
  pattern: >-
    Many sorted lists are walked at the same time, and the smallest front is always the next one. That is the job of a heap. The largest front never needs a heap, because the fronts only grow.
  build: >-
    Put the first dancer of each group into the heap, together with the number of the group. Remember the largest height. Now repeat. Take the smallest height from the heap. If the range from it to the largest one is smaller than the best range, store it. Then put the next dancer of this group into the heap and update the largest height. If the group is empty, stop.
  corners: >-
    A new dancer is not always taller than all others, so take the larger one of the old and the new height. If two ranges have the same size, the first one that was found begins lower, so do not replace it. With a single group, the range has the size 0.
complexity:
  time: O(n log k)
  space: O(n)
  why: Each of the n dancers goes through a heap with k places at most once.
method:
  name: Walk through many sorted lists at once
  spot:
    - Several sorted lists, and you need something from each one
    - Always the smallest front is the next one to move
    - Lists are merged, or a range must cover all of them
  steps:
    - Put the front of each list into a heap.
    - Take out the smallest one, and use it.
    - Put in the next one from the same list.
    - Keep other values, such as the largest front, on the side.
  why: >-
    Take any lower end of a range. The best partner from each group is the first dancer who is at least as tall, because taller ones only make the range larger. When a dancer is on top of the heap, the heap holds exactly these partners for all groups, since everybody shorter has been taken out before. So for each possible lower end, the best range is looked at. When a group is empty, no larger lower end has a partner from this group.
ways:
  - name: Look for the smallest front in all groups
    time: O(n × k)
    note: Without a heap. Fine for a few hundred groups.
  - name: Sort all dancers, and move a window over them
    time: O(n log n)
    note: Count how many groups are in the window. Works also when the groups are not sorted.
  - name: A heap with one dancer of each group
    time: O(n log k)
    note: Needs no second sorting, and the lists can even come in slowly.
tips:
  - Store the group with each height, so that you know from where the next dancer comes.
  - Replacing the top of a heap is faster than a pop and a push. In Python, this is heapreplace.
  - The largest front never gets smaller. So one variable is enough for it.
twists:
  - change: Merge all lists into one sorted list.
    then: Use the same loop, and write down each height that you take out.
  - change: Which is the k-th smallest height over all groups?
    then: Take out k dancers in this way, and stop.
  - change: One group is allowed to stay away.
    then: Move a window over all sorted dancers, and stop when all groups but one are in it.
practice:
  name: Smallest Range Covering Elements from K Lists
  url: https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/
bug:
  hints:
    - In the samples, each new dancer is taller than everybody else on the photo.
    - The next dancer of the group is still shorter than someone else. Who is the tallest one then?
  broken: 'tallest = height'
  fixed: 'tallest = Math.max(tallest, height)'
  why: The broken line takes each new dancer as the tallest one. But a dancer from another group can still be taller.
---
A dance school has `k` groups. For a photo, each group sends exactly one dancer. The photo looks best if the shortest and the tallest dancer on it have nearly the same height.

You know the heights of all dancers in each group, from the shortest to the tallest one. Which range of heights is the smallest one that has a dancer from each group in it? The size of a range is its upper end minus its lower end. If there are several smallest ranges, take the one with the lowest heights.

## Input

The first line has `k`. Each of the next `k` lines describes one group. It has the number of dancers in the group, and then their heights in order.

## Output

Print the lower and the upper end of the range, on one line.

## Limits

- `1 ≤ k ≤ 50,000`
- each group has at least one dancer, and there are at most `200,000` dancers in total
- each height is a number from `1` to `1,000,000,000`
