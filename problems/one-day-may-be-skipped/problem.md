---
title: One day may be skipped
level: medium
topic: dynamic-programming
added: 2027-01-02T03:18:00+06:00
summary: Choose days in a row with the largest sum of points. You may leave out one of them. What is the best sum?
time: 1
memory: 256
samples: 2
notes:
  - Take all five days and leave out the fourth one. The sum is 4 - 2 + 5 + 6 = 13.
  - Both days are good, so nothing is left out.
hints:
  - Forget the skipped day for a moment. What is the best sum of a stretch that ends today, if you know the best one that ended yesterday?
  - Now a stretch that ends today is in one of two states. Either one day was left out already, or not. How do you get from one state to the other one?
  - Keep two numbers. The first one is for stretches without a gap, and the second one for stretches with one gap. Today is either added, or it is the day that is left out. What must the numbers be before the first day?
quiz:
  options: [greedy, two-pointers, prefix-sums]
  tell: >-
    The best result up to today follows from the best result of yesterday. One extra right, used or not used yet, gives a second number.
thinking:
  limits: >-
    There are up to 200,000 days, so looking at all stretches takes too long. Two numbers that are updated each day are enough.
  slow: >-
    For each stretch, add up all days, and take away the smallest one if this helps.
  pattern: >-
    For a stretch that ends today, only its sum and whether a day was left out matter for the future.
  build: >-
    Let "full" be the best sum of a stretch that ends today with no day left out. Let "skipped" be the best sum when one day was left out. For a new day, the new value of "skipped" is the larger one of two cases. Either the day is added to a stretch with a gap, or the day itself is left out of a full stretch. The new value of "full" is the day alone or the day added to the old one. Update "skipped" first, because it needs the old value of "full". The answer is the largest value that ever comes up.
  corners: >-
    At least one day must stay. So before the first day, both numbers are minus infinity and not 0. If all days are bad, the answer is the best single day. Leaving out the first or the last day of a stretch is never needed, but it does no harm.
complexity:
  time: O(n)
  space: O(1)
  why: Each day changes two numbers with a few steps.
method:
  name: One number for each state
  spot:
    - The best stretch of a row is asked
    - One exception is allowed
    - The order of the items is fixed
  steps:
    - Find the states that matter.
    - Write down how a new item changes each state.
    - Update in the right order.
    - Keep the best value of all.
  why: >-
    Every allowed choice ends on some day, and it has either no gap or one gap. Look at the best choice without a gap that ends today. Without today, it is empty or a choice without a gap that ended yesterday, and this one must be the best of its kind. So "full" is right. Look at the best choice with one day left out. If today is added, the gap was before, and the rest is the best such choice that ended yesterday. If today is the gap, the rest is a full choice that ended yesterday. There is no other case, so "skipped" is right too. Since minus infinity stands for "not possible", a choice without any day can never win.
ways:
  - name: All stretches with their smallest day
    time: O(n²)
    note: Fix the first day, and keep the sum and the smallest day while you go on. Good for testing.
  - name: Best sums from both sides
    time: O(n)
    note: Compute the best sum that ends at each day, and the best one that begins at each day. Then try each day as the gap. This needs two arrays.
  - name: Two numbers in one pass
    time: O(n)
    note: The same idea with almost no memory.
tips:
  - If one exception is allowed, keep a second number for "exception used".
  - Use minus infinity for states that are not possible yet. A 0 would mean "nothing was chosen", which is often not allowed.
  - When one number needs the old value of another one, think about the order of the updates.
twists:
  - change: Up to k days may be left out.
    then: Keep k + 1 numbers, one for each number of days left out.
  - change: The points of one day may be doubled.
    then: Use the same two states. In the step from the first state to the second one, add the day twice.
  - change: The chosen days form a ring.
    then: Also look at the days that are not chosen. They form a stretch in the middle.
practice:
  name: Maximum Subarray Sum with One Deletion
  url: https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/
bug:
  hints:
    - In the samples, the best sum is larger than 0.
    - Try three days with -5, -2 and -8 points. At least one day must stay. What does the broken code print?
  broken: 'let full = 0'
  fixed: 'let full = -Infinity'
  why: With 0 at the start, the first day can be left out of an empty stretch. Then no day is chosen at all, and the sum is 0.
---
For each of `n` days of a holiday, you know how many points it is worth. Bad days have negative points.

You choose days that follow each other, from some first day to some last day. If you like, you can leave out one of the days in between, for example because of bad weather. But at least one day must stay.

What is the largest possible sum of points?

## Input

The first line has `n`. The second line has the `n` points.

## Output

Print the largest sum.

## Limits

- `1 ≤ n ≤ 200,000`
- the points are from `-1,000,000` to `1,000,000`
