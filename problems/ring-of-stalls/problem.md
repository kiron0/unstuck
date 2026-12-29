---
title: Ring of stalls
level: medium
topic: dynamic-programming
added: 2026-12-29T08:19:00+06:00
summary: Stalls stand in a circle around a square, and each one wins or loses money. Rent the best run of neighbours.
time: 1
memory: 256
samples: 2
notes:
  - Take the stalls 4, 5, 1 and 2, with 2 + 6 + 4 + 1. The run goes over the end of the list.
  - Here, the best run does not go over the end. The stalls 2 to 4 bring 5 - 1 + 3.
hints:
  - Forget the circle first. For a straight row, what is the best run that ends exactly at stall i, if you know the best one that ends at the stall before?
  - A run on the circle either lies inside the row, or it goes over the end. What do the stalls look like that it leaves out in the second case?
  - They are a run inside the row. So take everything, and leave out the run with the smallest sum. One pass finds the largest and the smallest run together.
quiz:
  options: [heaps, union-find, binary-search]
  tell: >-
    The best run that ends here depends only on the best run that ends one step before. So one number is carried along the row.
thinking:
  limits: >-
    With 300,000 stalls, there are 90 billion runs on the circle. You need one or two passes over the list.
  slow: >-
    For each start, go around the circle once and keep the best sum. Every sum is almost the same as the one from the next start.
  pattern: >-
    A run that ends at some stall is either this stall alone, or it continues a run that ends one stall before. So a negative beginning is thrown away at once. The circle looks difficult, but what a run leaves out is a run as well. If one of them goes over the end, the other one does not.
  build: >-
    Go through the stalls once. Keep the best and the worst run that ends at the current stall, and also the best and the worst one seen anywhere. Add up all values. The answer is the larger one of the best run and the total without the worst run.
  corners: >-
    You must rent at least one stall. If all stalls lose money, the worst run is the whole circle, and leaving it out means renting nothing. Then take the best single stall, which the first part has already found. The sums can reach 3 × 10^14, so use 64 bits in C++.
complexity:
  time: O(n)
  space: O(1)
  why: One pass with a few numbers. Only the input itself takes memory.
method:
  name: Best run, and everything but the worst
  spot:
    - You look for a run of neighbours with the largest sum
    - The values can be negative
    - The list may be closed to a circle
  steps:
    - Carry the best sum that ends at the current item.
    - Do the same for the smallest sum.
    - Keep the best and the smallest one seen anywhere, and the total.
    - Compare the best run with the total without the smallest run.
  why: >-
    A best run that ends at stall i has a part before i, or it does not. If it has one, this part ends at i - 1 and must be the best of its kind, or you could replace it. So one comparison is enough for each stall. On the circle, a run over the end and the run that it leaves out add up to the total. So the first one is largest exactly when the second one is smallest.
ways:
  - name: Every start and every length
    time: O(n²)
    note: Up to about 10,000 stalls.
  - name: The list twice in a row, with a limit on the length
    time: O(n)
    note: Uses running totals and a sliding minimum. Needed when a run may have at most k stalls.
  - name: Best run and smallest run
    time: O(n)
    note: One pass and no extra memory.
tips:
  - Start with the first value and not with zero. Then a list with only negative values works by itself.
  - On a circle, always look at the part that is left out. It is often easier.
  - To find the borders too, store where the current run began each time it starts again.
twists:
  - change: You may also rent nothing
    then: Then zero is allowed, and the special case disappears.
  - change: At most k stalls
    then: Write the list twice, and find the smallest running total among the last k with a queue.
  - change: Values change between many questions
    then: Use a segment tree that stores the best and the worst run of each part.
practice:
  name: Maximum Sum Circular Subarray
  url: https://leetcode.com/problems/maximum-sum-circular-subarray/
bug:
  hints:
    - In the samples, some stalls win money.
    - What is left when the worst run is the whole circle?
  broken: 'return Math.max(best, total - worst)'
  fixed: 'return best < 0 ? best : Math.max(best, total - worst)'
  why: If all stalls lose money, the worst run holds every stall. The broken line then takes the empty rest with a sum of 0, but at least one stall must be rented.
---
`n` stalls stand in a circle around a market square. Stall `1` is next to stall `2`, stall `2` is next to stall `3`, and so on, and stall `n` is next to stall `1` again. For each stall, you know how much money it makes in one evening. If the number is negative, the stall loses money.

You want to rent a run of neighbouring stalls. You need at least one stall, and you can take at most all of them.

How much money can the best run make in one evening?

## Input

The first line has `n`. The second line has the money that each stall makes, in order.

## Output

Print the largest possible sum.

## Limits

- `1 ≤ n ≤ 300,000`
- Every number is between `-1,000,000,000` and `1,000,000,000`
