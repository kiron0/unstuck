---
title: Three parcels
level: medium
topic: two-pointers
added: 2026-12-29T09:15:00+06:00
summary: A drone carries exactly three parcels. Choose them so that the total weight is as close as possible to a target.
time: 2
memory: 256
samples: 2
notes:
  - The parcels with 2, 7 and 11 weigh 20 together. No other three get closer to 21.
  - The totals 9 and 11 are both one away from 10, so take the lighter one.
hints:
  - With only two parcels, you could sort them and start with the lightest and the heaviest one. If their total is too small, which of the two can never help again?
  - The lighter one, because the heaviest partner was already not enough for a larger total. So each step removes one parcel for good. How do you use this for three?
  - Fix the first parcel, and look for the best two among the parcels after it. Do this for each first parcel, and keep the best total.
quiz:
  options: [greedy, stacks, heaps]
  tell: >-
    The order of the parcels does not matter, so you may sort them. After that, one end makes the total larger, and the other end makes it smaller.
thinking:
  limits: >-
    3,000 parcels make 4.5 billion groups of three, which is too many. But 3,000 times one pass over the list is only 9 million steps, or half of that.
  slow: >-
    Try all groups of three. Or fix two parcels and use binary search for the third one. The second way is good, but it still does more than needed.
  pattern: >-
    With one parcel fixed, a small target is left for two others. In a sorted list, you can move two pointers from both ends towards each other. If the total is too small, only a heavier left parcel can help. If it is too large, only a lighter right one can. No good pair is ever jumped over.
  build: >-
    Sort the weights. For each parcel as the first one, put the left pointer directly after it and the right pointer at the end. While they are at different parcels, compute the total, compare it with the best so far, and move one pointer. Stop at once if the target is hit exactly.
  corners: >-
    The two pointers must never be at the same parcel, or it would be taken twice. If two totals are equally close, take the smaller one. Start with a real group of three, or with infinity, and never with zero. In C++, a total can be 3 × 10^9, which is too large for an int.
complexity:
  time: O(n²)
  space: O(1)
  why: For each first parcel, the two pointers together move at most n times. Sorting is cheaper than that.
method:
  name: Fix one, close in on two
  spot:
    - You choose three or four items with a given sum
    - The order of the items does not matter
    - About n² steps are allowed
  steps:
    - Sort the values.
    - Fix the first item with a loop.
    - Start with the next item and the last one.
    - Move the left pointer if the sum is too small, and the right one if it is too large.
    - Keep the best sum on the way.
  why: >-
    Say that the total is below the target. Then the left parcel with any other partner that is still in the game gives an even smaller total, which is further away. So all these pairs can be skipped at once. The same is true for the right parcel when the total is above the target. So every pair is either looked at, or it is worse than one that was.
ways:
  - name: All groups of three
    time: O(n³)
    note: Up to about 1,000 parcels.
  - name: Two loops and binary search
    time: O(n² log n)
    note: Search for the value that would fit best, and look at both neighbours.
  - name: One loop and two pointers
    time: O(n²)
    note: Simple, and no extra memory.
tips:
  - Write down which pairs a move throws away. This is the whole proof, and it also tells you which pointer to move.
  - The same idea counts groups below a limit. Then a move adds many pairs at once.
  - For four items, use two loops outside and two pointers inside.
twists:
  - change: Find all different groups with exactly the target
    then: Skip equal values after each found group, and also equal first values.
  - change: How many groups are lighter than the target?
    then: If the total is small enough, all partners between the pointers fit too. Add their number and move the left pointer.
  - change: Each parcel can be used several times
    then: Let the left pointer start at the first parcel itself, and allow both pointers at the same place.
practice:
  name: 3Sum Closest
  url: https://leetcode.com/problems/3sum-closest/
bug:
  hints:
    - In the samples, no parcel would help if it could be taken twice.
    - What happens when both pointers are at the same parcel?
  broken: 'while (left <= right) {'
  fixed: 'while (left < right) {'
  why: The broken loop also looks at the case where both pointers are at the same parcel. Then this parcel is counted twice, although it exists only once.
---
A delivery drone flies best with a certain weight. It always carries exactly three parcels, and `n` parcels are waiting.

Choose three of them so that their total weight is as close as possible to the target `x`. The total may be smaller or larger than the target. If two totals are equally close, take the smaller one.

## Input

The first line has `n` and `x`. The second line has the weights of the parcels.

## Output

Print the total weight of the best three parcels.

## Limits

- `3 ≤ n ≤ 3,000`
- `1 ≤ x ≤ 3,000,000,000`
- Every parcel weighs between `1` and `1,000,000,000`
