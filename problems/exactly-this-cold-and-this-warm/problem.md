---
title: Exactly this cold and this warm
level: medium
topic: two-pointers
added: 2027-01-02T17:16:00+06:00
summary: In how many stretches of days is the coldest day exactly a and the warmest day exactly b?
time: 1
memory: 256
samples: 2
notes:
  - The stretches are days 1 to 3, days 1 to 4, days 2 to 3 and days 2 to 4. Day 5 is too warm.
  - Between the day with -1 and the day with 4, there is always the day with 6, which is too warm.
hints:
  - Which days can never be in a good stretch? What do they do to the row of days?
  - Fix the last day of a stretch. Which beginnings are good? Think about the last day with a and the last day with b.
  - For a fixed last day, all good beginnings are side by side. Where do they begin, and where do they end?
quiz:
  options: [prefix-sums, stacks, binary-search]
  tell: >-
    Stretches are counted by their last day, and a few marks only ever move forward.
thinking:
  limits: >-
    With 200,000 days, there are about 20,000,000,000 stretches. So they cannot be tested one by one, and the answer needs a large type.
  slow: >-
    Begin at each day, walk to the right, and keep the coldest and the warmest day so far.
  pattern: >-
    For a fixed end, three days decide everything. These are the last day with a, the last day with b, and the last day outside of the range.
  build: >-
    Go through the days and remember three places. One is the last day that is colder than a or warmer than b. One is the last day with exactly a, and one is the last day with exactly b. A good stretch that ends today must begin after the forbidden day. And it must begin at or before the earlier one of the two other days, because both must be inside. So the number of good beginnings is the earlier one minus the forbidden one, or 0 if this is negative. Add it up for all days.
  corners: >-
    If a and b are equal, one day can be both. If a or b has not come yet, the count is 0, so begin all three places in front of the first day. A forbidden day after the last a or b gives a negative number, which must count as 0.
complexity:
  time: O(n)
  space: O(1)
  why: This is the extra space beside the row of days.
method:
  name: Three marks for each last day
  spot:
    - Count stretches with an exact smallest and largest value
    - Values outside of the range spoil everything
    - Only the latest places matter
  steps:
    - Fix the last item of the stretch.
    - Remember the last forbidden item.
    - Remember the last item of each wanted value.
    - Add the number of possible beginnings.
  why: >-
    Each stretch has exactly one last day, so if we count for each last day, nothing is counted twice. Fix a last day. The stretch has no forbidden day exactly if it begins after the last forbidden one. It holds a day with a exactly if it begins at or before the last such day, and the same is true for b. If all three hold, no day is colder than a and some day is exactly a, so the coldest day is a. In the same way, the warmest day is b. So the good beginnings are all days after the forbidden one, up to the earlier one of the other two. This is one block, and its size is a simple difference.
ways:
  - name: All stretches
    time: O(n²)
    note: Good for testing.
  - name: Three marks
    time: O(n)
    note: One walk and no extra lists.
  - name: Four easier counts
    time: O(n)
    note: Count the stretches inside of a range. Take the range from a to b, minus without a, minus without b, plus without both.
tips:
  - To count stretches, fix the end and ask for the number of beginnings.
  - Items that can never be used cut the row into independent parts.
  - Test the case where two special values are equal.
twists:
  - change: The coldest day may be a or warmer, and the warmest b or colder.
    then: Only the forbidden days matter. Add the distance from the last one to each day.
  - change: You want the longest good stretch.
    then: If there is a good beginning for a last day, the best one is right after the forbidden day.
  - change: There are many questions with other values for a and b.
    then: One walk for each question may be too slow. Then sort the questions and use a tree over the days.
practice:
  name: Count Subarrays With Fixed Bounds
  url: https://leetcode.com/problems/count-subarrays-with-fixed-bounds/
bug:
  hints:
    - In the samples, a and b are different.
    - Let a and b both be 5, and let there be two days with 5. How many stretches are good?
  broken: 'else if (degrees === warmest) lastWarm = day'
  fixed: 'if (degrees === warmest) lastWarm = day'
  why: If both values are equal, one day must move both marks. In the broken code, the second mark never moves, and nothing is counted.
---
For `n` days, somebody has written down the temperature of each day.

A stretch is one or more days in a row. You look for stretches where the coldest day has exactly `a` degrees and the warmest day has exactly `b` degrees.

How many such stretches are there?

## Input

The first line has `n`, `a` and `b`. The second line has `n` numbers, the temperatures of the days.

## Output

Print the number of stretches.

## Limits

- `1 ≤ n ≤ 200,000`
- all temperatures are from `-1,000` to `1,000`
- `-1,000 ≤ a ≤ b ≤ 1,000`
