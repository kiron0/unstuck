---
title: Flattering chart
level: hard
topic: binary-search
added: 2026-12-29T04:19:00+06:00
summary: Pick a stretch of days for a chart, so that a typical day looks as good as possible.
time: 2
memory: 256
samples: 2
notes:
  - From day 2 to day 4 the sales are 1, 7 and 6. Sorted, the middle one is 6. No stretch with at least three days has a better middle.
  - One day is enough here, so take the best day alone.
hints:
  - It is hard to find the best middle value directly. Is it easier to check whether some value can be reached?
  - The middle of a stretch is at least `x` exactly when more than half of its days are at least `x`. How can you turn "more than half" into a sum?
  - Write `+1` for days with at least `x` and `-1` for all others. Now you need a stretch with at least `k` days and a sum above zero. Running totals and their smallest value so far answer this in one pass.
quiz:
  options: [heaps, two-pointers, greedy]
  tell: >-
    You want the largest value that is still possible, and if a value is possible, every smaller one is too. So guess the value and check the guess.
thinking:
  limits: >-
    200,000 days make 20 billion stretches, and each one would need its middle. But a check in one pass takes 200,000 steps, and with halving you need only about 18 checks.
  slow: >-
    For each start, extend the stretch and keep the values sorted, for example with two heaps. That gives every middle, but there are far too many stretches.
  pattern: >-
    Sorting disappears when you fix a value `x`. Then only one thing about each day counts, whether it reaches `x` or not. The middle is at least `x` if the days that reach it are the majority. A majority is a sum of plus and minus ones above zero. And if `x` works, every smaller value works as well.
  build: >-
    To check `x`, build the running totals of plus and minus ones. For each end, all starts that are at least `k` days back are allowed. The best one has the smallest total. Keep this smallest total while you go, and see whether the difference is above zero. Then use binary search over the sorted sales, because the answer is always one of them.
  corners: >-
    For an even number of days, the middle is the smaller one of the two in the middle. That is why the sum must be above zero, and zero is not enough. The smallest total may only include starts that are far enough back. The smallest value of all days always works.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting, and then about 18 checks with one pass each.
method:
  name: Guess the middle, count the majority
  spot:
    - The question is about a middle value, or the k-th value
    - You want the largest or smallest one that is possible
    - For a fixed value, each item only counts as yes or no
  steps:
    - Sort the values, since the answer is one of them.
    - For a guess, replace each item by plus one or minus one.
    - Check whether some allowed stretch has a sum above zero.
    - If yes, try a larger value, and if no, a smaller one.
  why: >-
    In a stretch with `m` days, the middle is the value at place `(m + 1) / 2`, rounded down. It is at least `x` when fewer than that many days are below `x`, and this means that more days reach `x` than not. So the sum tells the truth for each stretch. A larger guess can only turn plus into minus, so once a guess fails, all larger ones fail too. This makes the search valid.
ways:
  - name: Every stretch, with sorted values
    time: O(n² log n)
    note: Up to about 2,000 days.
  - name: Guess, and check every stretch
    time: O(n² log n)
    note: No better. The check needs the idea with the smallest total.
  - name: Guess, and use the smallest total so far
    time: O(n log n)
    note: One simple loop for each guess.
tips:
  - For questions about a middle value, think of plus one and minus one.
  - Let the binary search run over the sorted values, not over all numbers. Then it ends on a real value.
  - Test stretches with an even number of days. The rule for the middle is easy to get wrong.
twists:
  - change: The best average in place of the middle
    then: Guess the average, subtract it from each day, and look for a stretch with a sum of at least zero.
  - change: The stretch must have exactly `k` days
    then: Compare each total with the one exactly k days back. Or slide a window with two heaps.
  - change: The middle of the whole list when you may leave out up to `k` days
    then: Sorting is enough. Leave out the smallest ones.
practice:
  name: Max Median
  url: https://codeforces.com/problemset/problem/1486/D
bug:
  hints:
    - Try two days with sales 1 and 8, and k = 2.
    - With an even number of days, half of them can reach the guess. Is that enough?
  broken: 'if (total[day] - lowest >= 0) return true'
  fixed: 'if (total[day] - lowest > 0) return true'
  why: A sum of zero means that exactly half of the days reach the guess. Then the smaller one of the two middle values is below it.
---
A shop has a list with its sales on `n` days. For an advertisement, the owner wants to show a chart of some days in a row. The chart needs at least `k` days, and a typical day in it should look as good as possible.

The typical day is the middle one after the days of the chart are sorted by their sales. For an even number of days, there are two in the middle, and the smaller one counts.

Find the highest possible sales on the typical day.

## Input

The first line has `n` and `k`. The second line has the sales of each day, in order.

## Output

Print the sales on the typical day of the best chart.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- All sales are between `1` and `1,000,000,000`
