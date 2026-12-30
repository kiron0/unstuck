---
title: Doors that change a number
level: medium
topic: dynamic-programming
added: 2026-12-30T15:30:00+06:00
summary: Each door in a corridor multiplies your points by its number. Where should you go in and where should you leave?
time: 1
memory: 256
samples: 2
notes:
  - Go in before the first door and leave after the third one. Your points become 2, then -6, then 12.
  - Go through the door with 0 alone, or together with others. All other ways end below 0.
hints:
  - Suppose that you must leave after a certain door. Which ways in are worth looking at, and what do you know from the door before?
  - A door with a number below 0 turns everything around. The best points turn into the worst ones. So which way in could suddenly be the best one?
  - Keep two numbers for each door, the largest and the smallest product of a stretch that ends there. Both follow from the same two numbers of the door before, or the stretch starts at this door.
quiz:
  options: [prefix-sums, binary-search, union-find]
  tell: >-
    The best stretch that ends at a door follows from the stretches that end just before it. You only have to remember the smallest product as well as the largest one.
thinking:
  limits: >-
    There are up to 200,000 doors, so you cannot try all pairs of a first and a last door. One walk along the corridor is what you want.
  slow: >-
    For each way in, walk to the right and multiply. That is 20,000,000,000 steps for a long corridor.
  pattern: >-
    With sums, it is enough to know the best stretch that ends here. With products, a bad stretch can become the best one at the next door below 0. So keep the best and the worst one.
  build: >-
    Walk along the doors. At each door, there are three candidates, which are the door alone, the best product before times this door, and the worst product before times this door. The largest of the three is the new best product, and the smallest is the new worst one. The answer is the largest best product that you ever saw.
  corners: >-
    You must go through at least one door, so with a single door of -3, the answer is -3. After a door with 0, every longer stretch is 0, and a new start at the next door is needed. Work out both new values from the old ones, and do not mix them.
complexity:
  time: O(n)
  space: O(1)
  why: Each door is looked at once, and only two products and the record are kept.
method:
  name: Keep the best and the worst
  spot:
    - A best stretch in a row
    - Values are multiplied and can be below zero
    - A sign can turn the worst into the best
  steps:
    - Keep the largest and the smallest product that ends here.
    - At the next item, form three candidates.
    - Take the largest and the smallest of them.
    - Remember the largest one ever seen.
  why: >-
    A stretch that ends at a door is either this door alone or a stretch that ends one door earlier, times this door. If the number of the door is above 0, a larger product before gives a larger one now, so the best comes from the best. If it is below 0, a smaller product before gives a larger one now, so the best comes from the worst. In both cases, all other stretches lie between the two, and so do their products. So the two extreme ones are enough.
ways:
  - name: Try each way in
    time: O(n²)
    note: Fine for a few thousand doors.
  - name: Keep the best and the worst product
    time: O(n)
    note: One walk, and it treats zeros and signs without special cases.
  - name: Split at zeros and count the signs
    time: O(n)
    note: Between two zeros, take everything, or cut off the front or the back up to the first or last door below 0.
tips:
  - Compute the three candidates first and assign afterwards. If you overwrite the best product too early, the worst one is computed from a wrong value.
  - Try short rows by hand, such as one door below 0, or a 0 between two good parts.
  - Products grow very fast. Check whether the task promises a bound or asks for a remainder.
twists:
  - change: You want the longest stretch with a product above 0.
    then: Keep two lengths, one for products above 0 and one for products below 0, and swap them at each number below 0.
  - change: The numbers are not bounded, and you need the exact stretch.
    then: Compare by the number of digits first, for example with sums of logarithms, or split at zeros and use only the signs.
  - change: You may skip one door.
    then: Keep the same two values once more for the case that a door has already been skipped.
practice:
  name: Maximum Product Subarray
  url: https://leetcode.com/problems/maximum-product-subarray/
bug:
  hints:
    - In the samples, it is never necessary to start behind a door with 0.
    - What happens to both products at a door with 0, and how can they ever grow again?
  broken: const ends = [best * door, worst * door]
  fixed: const ends = [door, best * door, worst * door]
  why: The broken line only makes old stretches longer. So every stretch starts at the first door. After a door with 0, everything stays 0 for ever, although a new start behind it can be much better.
---
In a game, you come to a long corridor with `n` doors in a row. Each door has a whole number on it. When you go through it, your points are multiplied by this number.

You start with exactly 1 point. There are ladders between the doors, so you can enter the corridor before any door and leave it after any later one. In between, you go straight on, door by door. You must go through at least one door.

How many points can you have at the end?

## Input

The first line has `n`. The second line has the `n` numbers on the doors, in order.

## Output

Print the largest possible number of points.

## Limits

- `1 ≤ n ≤ 200,000`
- each number is from `-100` to `100`
- for each stretch of doors, the product is from `-1,000,000,000,000,000` to `1,000,000,000,000,000`
