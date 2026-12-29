---
title: A level hedge
level: hard
topic: heaps
added: 2026-12-29T19:17:00+06:00
summary: One stretch of a hedge must get the same height everywhere. Which stretch needs the least work?
time: 3
memory: 256
samples: 2
notes:
  - The bushes 2 to 4 have the heights 4, 5 and 7. With height 5 for all, the work is 1 + 0 + 2 = 3.
  - All stretches of two bushes need the same work, so the first one counts.
hints:
  - Look at one stretch only. Which height should all its bushes get? Try three bushes with the heights 1, 2 and 100.
  - The best height is the one in the middle of the sorted order. The work is then the sum of the upper half minus the sum of the lower half. What must you know about the two halves?
  - Keep the lower half in a heap with the largest on top, and the upper half in a heap with the smallest on top. When a bush leaves the stretch, only change the sums and the sizes. Throw it out of its heap later, when it comes to the top.
quiz:
  options: [union-find, tries, graphs]
  tell: >-
    You always need the item in the middle, while items come and go. The two halves meet at the top of two heaps.
thinking:
  limits: >-
    There can be 200,000 bushes and just as many stretches. A new sort for each stretch would take far too long.
  slow: >-
    Sort each stretch, take the middle height, and add up all differences. This takes n × k steps or more.
  pattern: >-
    A window moves along a list, and you need its middle value. So keep two halves and repair them after each step. Heaps cannot remove an item from the inside, but they do not have to. An old item does no harm until it reaches the top.
  build: >-
    Join the height and the place of a bush into one number, so that all numbers are different. For each new bush, first take the old one out of the sums. It belongs to the lower half if it is not above the top of that half. Then throw away old items from both tops. Put the new bush into the right half, and move one bush over if the sizes are wrong. Clean the tops again. Now the top of the lower half is the middle.
  corners: >-
    The bush that leaves can be the middle one itself. With an odd k, the lower half has one bush more. The sums can reach 200 trillion, which needs 64 bits in C++. If two stretches are equally cheap, take the first one.
complexity:
  time: O(n log n)
  space: O(n)
  why: At each step, one bush goes into a heap and at most one moves over. Each is thrown out at most once.
method:
  name: Two halves with late removal
  spot:
    - The middle value of a window that moves
    - The sum of distances to the best common value
    - Items must leave a heap, but not from its top
  steps:
    - Keep a lower and an upper half, with their sums and real sizes.
    - Take a leaving item out of the sum and the size at once.
    - Throw it out of the heap when it comes to the top.
    - Move one item over when the sizes are wrong, and read the middle from the top.
  why: >-
    Think of a common height and raise it by one. Each lower bush now needs one step more, and each higher bush one step less. So it pays to go up as long as more bushes are above than below. That ends at the middle. There, each bush of the upper half adds its height minus the middle, and each bush of the lower half adds the middle minus its height. An old item inside a heap changes nothing, because you only read the top, the sums and the sizes that you count yourself.
ways:
  - name: Sort each stretch
    time: O(n × k log k)
    note: Good for checking.
  - name: Two balanced trees
    time: O(n log k)
    note: Short in C++, because a set can remove any item. Other languages often have no such set.
  - name: Two heaps with late removal
    time: O(n log n)
    note: Works in each language that has a heap.
  - name: A Fenwick tree over all sorted heights
    time: O(n log n)
    note: Stores counts and sums, and finds the middle by walking down. All heights must be known at the start.
tips:
  - Test the idea with an even k. Each height between the two middle ones is equally good then.
  - Join height and place as height × 2¹⁸ + place. This breaks ties, and it tells you when an item is old.
  - Never use the length of a heap as the size of a half, because it also counts the old items.
twists:
  - change: Print only the middle height of each stretch.
    then: The same two heaps, but without the sums.
  - change: Bushes can only be cut, and not made higher.
    then: The best height is the lowest one. A queue for the smallest value of a window is enough.
  - change: The work is the square of the difference.
    then: The best height is the average. You only need the sum and the sum of the squares.
practice:
  name: Sliding Window Cost
  url: https://cses.fi/problemset/task/1077
bug:
  hints:
    - In the samples, the bush that leaves is never the middle one.
    - The stretch moves on, and the first bush of the old stretch was its middle. To which half did it belong?
  broken: 'if (gone < -low[0]) {'
  fixed: 'if (gone <= -low[0]) {'
  why: The middle bush is the top of the lower half. The broken line takes it out of the upper half, so both sums and the size of the lower half are wrong from then on.
---
A hedge has `n` bushes in a row, and you know the height of each one. You want a stretch of `k` bushes next to each other to have exactly the same height.

It takes one minute to make a bush one centimetre lower. It also takes one minute to tie up its branches so that it gets one centimetre higher. You can choose the common height freely.

Which stretch needs the least time?

## Input

The first line has `n` and `k`. The second line has the `n` heights in centimetres.

## Output

Print the smallest number of minutes, and the number of the first bush of this stretch. If there are several such stretches, choose the one that begins first.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- each height is a number from `1` to `1,000,000,000`
