---
title: Two bakeries on one walk
level: easy
topic: dynamic-programming
added: 2027-01-01T02:20:00+06:00
summary: Visit two bakeries in one street. Good cake makes you happy, but every step between them costs some joy.
time: 2
memory: 256
samples: 2
notes:
  - The bakeries 1 and 3 give 8 + 5, and they are 2 steps apart, so the joy is 11. The bakeries 1 and 5 give 8 + 6 - 4 = 10.
  - There are only two bakeries, so 4 + 1 - 1 = 4.
hints:
  - The joy of a pair is a[i] + a[j] - (j - i). Can you split this into a part that depends only on i and a part that depends only on j?
  - It is (a[i] + i) + (a[j] - j). If you know j, which i is the best one?
  - Walk from left to right. Keep the largest a[i] + i of all bakeries so far. For each bakery j, add a[j] - j to it, and then update the largest value.
quiz:
  options: [two-pointers, greedy, prefix-sums]
  tell: >-
    The value of a pair falls apart into one part for each of its two items. Then the best partner on the left is a single number that you can carry along.
thinking:
  limits: >-
    There are up to 300,000 bakeries, so there are 45,000,000,000 pairs. You must find the best partner for each bakery without looking at all of them.
  slow: >-
    Compute the joy of every pair, and keep the largest one.
  pattern: >-
    The distance j - i mixes both items, but it is only a difference. So i can go to the first item and j to the second one. After that, the best first item is the same for everybody who comes later.
  build: >-
    Start with the first bakery as the best left one. For each later bakery, compute the best left value plus its own number minus its place. Keep the largest result. Then compare its own number plus its place with the best left value.
  corners: >-
    You have to visit exactly two bakeries. The joy can be negative if both cakes are bad, so do not start with 0 as the best result. Update the left value only after you used it, or a bakery would be paired with itself.
complexity:
  time: O(n)
  space: O(1)
  why: One walk with two comparisons for each bakery.
method:
  name: Split the pair, carry the best left part
  spot:
    - The best pair of items in a row
    - The value has a distance or a difference in it
    - The left partner comes before the right one
  steps:
    - Write down the value of a pair.
    - Sort its parts into left and right.
    - Carry the best left part along.
    - Use it for each right item, and then update it.
  why: >-
    For a fixed right bakery j, the part a[j] - j does not change. So the joy is largest if a[i] + i is largest, and this has nothing to do with j. The walk always knows the largest of these values among all bakeries before j. So it finds the best pair for each j. The best pair of all has some right bakery, and it was found when the walk was there.
ways:
  - name: All pairs
    time: O(n²)
    note: Two loops. Good for testing.
  - name: Lose one point for each step
    time: O(n)
    note: Carry the best left cake with you, and take away 1 at each step. This is the same calculation without the places.
  - name: Split the formula
    time: O(n)
    note: It works for many other formulas too.
tips:
  - If a formula has two indices, try to move everything with i to one side and everything with j to the other one.
  - Start a maximum with the first real value or with minus infinity, and not with 0.
  - Use the old best value first, and update it afterwards. This keeps the two items different.
twists:
  - change: You can go around a round square, and the shorter way counts.
    then: Write the row twice, and allow only distances of at most half of the circle. Then a queue with the best values of a window helps.
  - change: The two bakeries may be at most k steps apart.
    then: The best left value must come from a window. Keep the candidates in a queue with falling values.
  - change: You visit three bakeries, and the steps from the first to the last one count.
    then: Carry two values along, the best single left part and the best pair without the last part.
practice:
  name: Best Sightseeing Pair
  url: https://leetcode.com/problems/best-sightseeing-pair/
bug:
  hints:
    - In the samples, the best joy is larger than 0.
    - There are two bakeries, and both have terrible cake with the value 0. What is the joy of the walk?
  broken: 'let best = 0'
  fixed: 'let best = -Infinity'
  why: The walk has to be done, even if it is no fun. The best joy can be below 0, and the broken line never prints a number below 0.
---
In a long street, there are `n` bakeries, one after another. For each bakery, you know how happy its cake makes you.

Today, you want to visit exactly two of them. First you eat cake in one bakery, and then you walk on to another one. Each step from a bakery to the next one costs 1 point of joy. So if you visit bakery `i` and then bakery `j`, you walk `j - i` steps and lose as many points.

The walk to the first bakery and the walk home do not count. How much joy can you have at most?

## Input

The first line has `n`. The second line has `n` numbers, the happiness from the cake of each bakery in the order of the street.

## Output

Print the largest possible joy.

## Limits

- `2 ≤ n ≤ 300,000`
- each number is from `0` to `1,000,000,000`
