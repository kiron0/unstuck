---
title: A trip of the right length
level: medium
topic: queues
added: 2027-01-01T21:16:00+06:00
summary: Each day brings some joy or some trouble. Choose days in a row for a trip that is not too short or too long.
time: 1
memory: 256
samples: 2
notes:
  - The days 2 to 4 give 4 - 1 + 5 = 8. The day with 5 alone would be too short, and all five days are too long.
  - Every day is a bad one, but the trip must have at least 2 days. The days 1 and 2 give -3, and the days 2 and 3 give -5.
hints:
  - The joy of some days in a row is the total up to the last day minus the total before the first day. If the last day is fixed, what do you want to subtract?
  - You want the smallest earlier total, but only from certain places. Which starts are allowed for a fixed last day? How does this set change when the last day moves on by one?
  - One start comes in and one goes out. If a new total is smaller than an older one, can the older one ever be useful again? Keep the useful ones in a queue.
quiz:
  options: [dynamic-programming, heaps, two-pointers]
  tell: >-
    The smallest value of a window is needed while the window moves. A queue that keeps only the useful starts gives it at once.
thinking:
  limits: >-
    There are up to 200,000 days, and the allowed lengths can be very different. Trying all trips takes up to 20,000,000,000 steps. With the queue, each day is added once and removed once.
  slow: >-
    For each first day, add up the days one by one, and look at the sum when the length is allowed.
  pattern: >-
    With running totals, a sum becomes a difference of two numbers. For a fixed end, the best start is the smallest total in a window, and this window moves along with the end.
  build: >-
    Compute the running totals, with 0 before the first day. Go through the ends from day a on. The start that is exactly a days before comes into the queue. Before this, remove all totals at the back that are not smaller. Then remove the front if it is more than b days before the end. Now the front is the best start, so compare the difference with the best one so far.
  corners: >-
    All values can be negative. Then the answer is negative, so do not begin with 0 as the best value. The shortest and the longest length can be equal. The trip can begin on the first day, so the total 0 at the start is needed.
complexity:
  time: O(n)
  space: O(n)
  why: Each start goes into the queue once and leaves it at most once.
method:
  name: Smallest start in a moving window
  spot:
    - The sum of a stretch is asked
    - Its length has a lower and an upper limit
    - Values can be negative
  steps:
    - Compute the running totals.
    - Let a new start in when it is allowed.
    - Remove worse starts at the back.
    - Remove starts that are too far away at the front.
    - Use the front for each end.
  why: >-
    Suppose start q comes later than start p, and its total is not larger than that of p. Then q is at least as good as p for every end, and it stays allowed for longer. So p can be forgotten as soon as q comes in. This means that the totals in the queue rise from front to back, and the front is the smallest one. The starts also leave the window in the order in which they came in. So only the front can be too far away. Therefore, for each end, the front is the smallest total among all allowed starts, and the difference is the best sum for this end.
ways:
  - name: Try all trips
    time: O(n²)
    note: Good for testing and for short rows.
  - name: Heap of totals
    time: O(n log n)
    note: Keep all starts in a heap, and throw away the top as long as it is too far away. This works too, with a bit more time.
  - name: Queue of useful starts
    time: O(n)
    note: No sorting is needed at all.
tips:
  - Turn the sum of a stretch into a difference of two running totals. Then only one of the two is still to be chosen.
  - In a queue for the smallest value of a window, a new value removes all larger ones at the back.
  - Write down which starts are allowed for one end, as from end - b to end - a. This avoids mistakes by one.
twists:
  - change: There is no upper limit for the length.
    then: No queue is needed. Just keep the smallest total of all starts that are allowed.
  - change: The days form a circle, like the days of a year.
    then: Write the row twice, and allow at most n days.
  - change: The best average is asked, not the best sum.
    then: Guess the average, subtract it from each day, and check if a trip with a sum of at least 0 exists.
practice:
  name: Maximum Subarray Sum II
  url: https://cses.fi/problemset/task/1644
bug:
  hints:
    - In the samples, a trip that is one day too long would not be better.
    - All days have the value 1, and at most 2 days are allowed. What is the best sum? How many days does the broken code allow?
  broken: 'if (starts[front] < end - longest - 1) front++'
  fixed: 'if (starts[front] < end - longest) front++'
  why: A start that is more than the longest length before the end must leave. The broken line keeps it for one more day, so the trip can be one day too long.
---
You look at a calendar with `n` days. For each day, you know how much joy a trip would bring on this day. The number can be negative if the day brings trouble.

You want to choose days in a row for one trip. It must have at least `a` days and at most `b` days. What is the largest possible sum of joy?

## Input

The first line has `n`, `a` and `b`. The second line has `n` numbers, the joy for each day.

## Output

Print the largest possible sum.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ a ≤ b ≤ n`
- the joy of each day is from `-1,000,000,000` to `1,000,000,000`
