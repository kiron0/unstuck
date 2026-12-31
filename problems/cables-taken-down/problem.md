---
title: Cables taken down
level: medium
topic: trees
added: 2026-12-31T14:23:00+06:00
summary: A diary tells only half of the story of how a net of lighthouses was taken apart. Rebuild the whole net from it.
time: 2
memory: 256
samples: 2
notes:
  - The lighthouses 1, 2 and 3 are never in the diary, so each of them had only one cable. They go first, and all three hang on 4. Then 4 has just one cable left, which goes to 5.
  - Lighthouse 1 hangs on 2. After that, only the cable between 2 and 3 is left.
hints:
  - A lighthouse is written down once for each of its cables, except for the cable with which it goes itself. So how many cables does each one have?
  - One more than the number of times it is in the diary. So you know at the start which lighthouses have a single cable, and the one with the smallest number was the first to go. What changes after that day?
  - The other end loses one cable. Then again take the smallest number with one cable left. Either the other end has just become such a lighthouse and is smaller than all before, or you find the next one by moving a pointer upwards.
quiz:
  options: [heaps, union-find, graphs]
  tell: >-
    A net without circles always has ends with a single link. Taking off the ends one after another in a fixed order describes the whole tree.
thinking:
  limits: >-
    There are up to 200,000 lighthouses. If you look for the smallest one from the start each day, this takes up to 40,000,000,000 steps. A heap does it with a few million steps, and a clever pointer needs even fewer.
  slow: >-
    On each day, go through all lighthouses from 1 upwards. Take the first one that is still there and is not written on this page or on a later one. This works for a few thousand lighthouses.
  pattern: >-
    The diary hides the number of cables of each lighthouse, and this number tells you who can go. So you can play the days again from the start. The only question is how to find the smallest free lighthouse quickly.
  build: >-
    Count how often each number is in the diary, and add 1. Move a pointer up to the first lighthouse with one cable. This is the first to go. On each day, print it with the number from the diary, and take one cable from the other end. If the other end has one cable left now and its number is below the pointer, it is the next to go. Otherwise move the pointer up to the next lighthouse with one cable. At the end, print the last one together with n.
  corners: >-
    If the other end becomes free but is above the pointer, do not take it yet, because smaller ones may be waiting. The pointer will find it later. The lighthouse n is never taken away, because at the end of a net there are always at least two free lighthouses, and n is not the smaller one.
complexity:
  time: O(n)
  space: O(n)
  why: The pointer only moves up, so it makes at most n steps in total. Each day needs a fixed number of steps besides that.
method:
  name: Take off the smallest end (Prüfer code)
  spot:
    - A tree is described by a list of n - 2 numbers
    - Ends are removed one after another in a fixed order
    - You know how often each number appears
  steps:
    - The number of links is the count plus 1.
    - Find the smallest end.
    - Link it with the next number in the list.
    - Update the other end, and find the next smallest end.
  why: >-
    A lighthouse that is not on the current page or on a later one, and that is still there, has exactly one cable, because every other cable of it would still have to be written down. So the count tells you exactly who is free, and the rule of the workers picks the smallest one. All free lighthouses below the pointer are gone, apart from one that has just become free. So the next one is either this one or the first free one from the pointer upwards. Each step of the days before is forced, so there is only one possible net.
ways:
  - name: Search from the start each day
    time: O(n²)
    note: Follows the story backwards. Good for testing.
  - name: Heap of free lighthouses
    time: O(n log n)
    note: Put each one in when it becomes free, and take out the smallest. Easy to get right.
  - name: One pointer
    time: O(n)
    note: Works because the smallest free number only goes down when the other end of the last cable becomes free.
tips:
  - Each list of n - 2 numbers belongs to exactly one tree. So there are n to the power of n - 2 different trees with n numbered points.
  - This also gives an easy way to make random trees for your tests. Choose n - 2 random numbers and rebuild the tree.
  - If a value can only go up, except for one special case, a pointer and one check can replace a heap.
twists:
  - change: You have the net, and you want to write the diary.
    then: Play it forwards with the same pointer. Each time, note the neighbour that is still there.
  - change: The workers always took the free lighthouse with the largest number.
    then: Let the pointer run down from n, and compare the other way round.
  - change: You want to know how many nets have exactly c cables at lighthouse 1.
    then: Then 1 is in the diary exactly c - 1 times. Choose these places, and fill the others with any other numbers.
practice:
  name: Prüfer Code
  url: https://cses.fi/problemset/task/1134
bug:
  hints:
    - In the samples, a lighthouse that becomes free is always the smallest free one at this moment.
    - The diary says 4, 5, 5. After the first day, 4 has one cable left. Who is the next to go?
  broken: 'if (cables[other] === 1) next = other'
  fixed: 'if (cables[other] === 1 && other < pointer) next = other'
  why: The broken line takes the other end as soon as it is free, even if lighthouses with smaller numbers are waiting. The workers always took the smallest number.
---
Once, `n` lighthouses were joined by `n - 1` cables, so that a message could get from each one to every other one. The lighthouses had the numbers from `1` to `n`.

Then the net was taken apart. On each day, the workers looked at all lighthouses that had only one cable left. Among these, they went to the one with the smallest number, and they took down the lighthouse and its cable. In the diary, they wrote only the number of the lighthouse at the other end of this cable.

When only two lighthouses and the cable between them were left, the workers stopped. So the diary has `n - 2` numbers.

A museum wants to show the old net. Find all cables.

## Input

The first line has `n`. The second line has the `n - 2` numbers in the diary, in the order of the days.

## Output

Print `n - 1` lines with two numbers each. For each day, print the lighthouse that was taken down and the one at the other end of its cable. On the last line, print the two lighthouses that were left, the smaller number first.

## Limits

- `3 ≤ n ≤ 200,000`
- each number in the diary is from `1` to `n`
