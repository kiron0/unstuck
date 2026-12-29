---
title: Boxes in the lift
level: hard
topic: bitmask-dp
added: 2026-12-29T14:17:00+06:00
summary: A lift can carry only so much at once. In how few rides do all boxes get upstairs, and how light can one ride be?
time: 2
memory: 256
samples: 2
notes:
  - One ride takes the boxes with 4 and 5, and the other one takes 7 and 2. All boxes weigh 18 together, so a lighter ride would leave a full 10 for the other one. No boxes make exactly 10.
  - All boxes fit into one ride.
hints:
  - Trying all ways to spread the boxes takes too long. Suppose you already know which boxes are upstairs. What else must you know to go on?
  - Only the number of rides and the weight of the last one matter. And if two ways need the same number of rides, the one with the lighter last ride is never worse.
  - For each set of boxes, store the best pair of rides and last weight. To get it, try each box of the set as the last one. It joins the last ride if it still fits, or starts a new one.
quiz:
  options: [two-pointers, trees, prefix-sums]
  tell: >-
    There are at most 18 boxes. That is a sign that all sets of boxes can be stored.
thinking:
  limits: >-
    With 18 boxes, there are 262,144 sets, but 6,400,000,000,000,000 orders. So sets are fine, and orders are not.
  slow: >-
    Try each order, and fill one lift after another. This finds the best plan, but it is only possible for about 9 boxes.
  pattern: >-
    Many orders bring the same set of boxes upstairs. For the rest of the work, it does not matter in which order they went. So keep only the best result for each set. That is dynamic programming over sets.
  build: >-
    Number the sets in binary, with one digit for each box. The empty set has one ride with weight 0. Go through the sets from small to large. For each box in the set, take the result for the set without it. If the box still fits into the last ride, add its weight. If not, begin a new ride with this box. Keep the best pair, first by the number of rides and then by the weight.
  corners: >-
    A ride can be filled exactly to the limit. Compare the rides first, and the weight only if they are equal. The answer asks for the lightest ride, and that is the last one, because the rides of a plan can be done in any order.
complexity:
  time: O(2ⁿ × n)
  space: O(2ⁿ)
  why: Each of the sets tries each of its boxes as the last one.
method:
  name: The best pair for each set
  spot:
    - About 20 items, and all of them must be used
    - Items go into bins, days or rides with a limit
    - Only the current bin matters for the next item
  steps:
    - Use the digits of a number for the items that are done.
    - Store the number of bins and the load of the last one.
    - Try each item as the last one of the set.
    - Compare first by bins, and then by load.
  why: >-
    Take a best plan for a set, and look at the box that was loaded last. Without it, there is a plan for the smaller set. If we replace that one by the stored best pair, the result can only stay equal or get better. With the same number of rides, a lighter last ride leaves more room. With one ride less, there is even room for a whole new ride, and any box fits into it. So the best pair for the smaller set is always enough.
ways:
  - name: Try all orders
    time: O(n! × n)
    note: Fill each ride as long as the next box fits. Up to about 9 boxes.
  - name: Take all sets that fit into one ride
    time: O(3ⁿ)
    note: For each set, try all of its parts as one ride. Slower, but works for other prices of a ride too.
  - name: The best pair for each set
    time: O(2ⁿ × n)
    note: The usual way.
tips:
  - Put both values into one number, as rides times a large number plus weight. Then a simple minimum compares them in the right order.
  - Removing a box always gives a smaller number. So a loop from 0 upwards has all results ready in time.
  - A heavy box first is a good plan for people, but it does not always give the best result. Test it against this solution.
twists:
  - change: There are 200 boxes, but only three different weights.
    then: Store how many boxes of each weight are done, in place of the set.
  - change: Some boxes must not ride together.
    then: Take whole rides at once. Mark all allowed sets first, and then combine them.
  - change: There are 100,000 boxes, and a good plan is enough.
    then: Sort them from heavy to light, and put each one into the first ride with room. This is never far from the best plan.
practice:
  name: Elevator Rides
  url: https://cses.fi/problemset/task/1653
bug:
  hints:
    - In the samples, no ride is filled exactly to the limit.
    - The last ride has 6 kilograms, the box has 4, and the limit is 10. Does it fit?
  broken: 'const next = last + weights[box] < limit ? before + weights[box] : (rides + 1) * size + weights[box]'
  fixed: 'const next = last + weights[box] <= limit ? before + weights[box] : (rides + 1) * size + weights[box]'
  why: The broken line starts a new ride when the lift would be filled exactly to its limit. But that is still allowed.
---
You are moving to a new flat and have `n` boxes. The lift can carry at most `x` kilograms at once, so you may need several rides. You can put any boxes together, and in any order. No box is heavier than `x`.

You want as few rides as possible. Among all plans with this number of rides, one ride should be as light as possible, because you want to ride along with these boxes.

How many rides do you need, and how heavy are the boxes in the lightest ride?

## Input

The first line has `n` and `x`. The second line has the weights of the `n` boxes.

## Output

Print the smallest number of rides, and the smallest weight that one ride can have then.

## Limits

- `1 ≤ n ≤ 18`
- `1 ≤ x ≤ 1,000,000,000`
- each box weighs from `1` to `x`
