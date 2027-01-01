---
title: Two holidays in the sun
level: medium
topic: prefix-sums
added: 2027-01-01T05:24:00+06:00
summary: Choose a holiday of a days and another one of b days that do not overlap, with as much sun as possible.
time: 2
memory: 256
samples: 2
notes:
  - The holiday of 2 days takes the days with 9 and 8, and the one of 1 day takes the day with 7. The sum is 24.
  - Both holidays together fill the whole time.
hints:
  - How do you get the sun of any number of days in a row with a single subtraction?
  - Use running totals. Now suppose that the holiday of a days comes first. For each place of the second holiday, which place of the first one is the best?
  - The best one that ends before the second one starts. When the second holiday moves one day to the right, only one new place is possible for the first one, so remember the best so far. Then do the same with b first, and take the larger result.
quiz:
  options: [two-pointers, dynamic-programming, greedy]
  tell: >-
    Sums of many stretches with fixed lengths are compared. With running totals, each sum is one subtraction, and the best earlier one can be remembered.
thinking:
  limits: >-
    There are up to 200,000 days. Trying all pairs of places would be up to 40,000,000,000 steps. You can afford only a few steps for each day.
  slow: >-
    Try each start for the first holiday and each start for the second one, and add up all days.
  pattern: >-
    There are two loops, over the place of each holiday. But for a fixed second holiday, only the best earlier one counts. This best one can only grow while you walk to the right. So the inner loop becomes a single number.
  build: >-
    Compute the running totals. Write a function for "first x days, then y days". It walks with the end of the second holiday from x + y to n. At each step, it looks at the new place for the first holiday, which ends just before the second one, and updates the best one. Then it adds the second holiday, and compares. Call it for a and b, and for b and a.
  corners: >-
    The longer holiday can be the first or the second one, so both orders have to be tried. The two holidays may touch each other. If a + b is n, there are only two plans. The best single holidays may overlap, so you cannot choose them one after the other.
complexity:
  time: O(n)
  space: O(n)
  why: One walk for the totals, and one walk for each of the two orders.
method:
  name: Best earlier one, plus the current one
  spot:
    - Two stretches that must not overlap
    - The lengths are fixed
    - The sum of both should be as large as possible
  steps:
    - Prepare running totals.
    - Fix which stretch comes first.
    - Walk with the second one, and remember the best first one.
    - Do the same for the other order.
  why: >-
    In each plan, one of the two holidays ends before the other one starts. So each plan belongs to one of the two orders. Take the order with a first, and look at some place of the second holiday. All allowed places for the first one end at or before its start. The walk has looked at all of them, because exactly one new place is added with each step. So the remembered number is the best partner for this place. After the walk, every place of the second holiday has been combined with its best partner, and the largest sum is the best plan in this order. The better one of both orders is the best of all plans.
ways:
  - name: All pairs
    time: O(n²)
    note: With running totals, each pair is only one step. Good for testing.
  - name: Best left and best right
    time: O(n)
    note: Store for each day the best holiday of a days before it, and the best one after it. Then walk once with the holiday of b days.
  - name: One number
    time: O(n)
    note: The walk remembers only the best first holiday.
tips:
  - If two things must not overlap, fix which one is first. Then the rest gets easy.
  - Try your plan with a longer first part and with a shorter first part. A missing case shows up at once.
  - Taking the best one first and then the best of the rest can go wrong. The first choice may destroy two good places.
twists:
  - change: There are three holidays with the same length.
    then: Remember the best plan with one holiday, and with two holidays, up to each day.
  - change: The lengths are free, but each holiday has at least one day.
    then: Find the best stretch that ends before each day, and the best one that starts after it. This only makes sense if some numbers are negative.
  - change: There must be at least g days between the two holidays.
    then: The first holiday has to end g days earlier. Only one index changes.
practice:
  name: Maximum Sum of Two Non-Overlapping Subarrays
  url: https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/
bug:
  hints:
    - In the samples, it is best to take the holiday of a days first.
    - Take a = 1 and b = 2, and the days 5, 5, 0, 9. Which holiday should be the first one?
  broken: 'return String(plan(a, b))'
  fixed: 'return String(Math.max(plan(a, b), plan(b, a)))'
  why: The broken line only tries the plans in which the holiday of a days comes first. The other order can be better.
---
The weather service has a forecast for the next `n` days. For each day, you know how many minutes of sun there will be.

You want to go on two holidays, one with exactly `a` days in a row and one with exactly `b` days in a row. It does not matter which one comes first. No day can belong to both of them, but the second holiday may start on the day after the first one ends.

How many minutes of sun can you get in both holidays together?

## Input

The first line has `n`, `a` and `b`. The second line has `n` numbers, the minutes of sun for each day.

## Output

Print the largest possible sum.

## Limits

- `2 ≤ n ≤ 200,000`
- `1 ≤ a, b` and `a + b ≤ n`
- each day has from `0` to `1,440` minutes of sun
