---
title: The hardest climb of each day
level: hard
topic: dynamic-programming
added: 2027-01-01T03:23:00+06:00
summary: Split a trail with many climbs into d days. Each day hurts as much as its hardest climb. Keep the sum small.
time: 3
memory: 256
samples: 2
notes:
  - On day 1, you do only the climb of 4. On day 2, the hardest climb is 9. The sum is 13.
  - There are three days, but only two climbs.
hints:
  - Think about the last day. If it begins after climb j, what is the cost of this plan?
  - Let best(i) be the lowest cost for the first i climbs with one day less. Then you look for the smallest best(j) plus the hardest climb after j. How does the hardest climb change when j moves to the left?
  - It only changes at climbs that are higher than all climbs after them. Keep these on a stack that falls. Each entry stores the lowest best(j) of its group. A new climb swallows all lower ones, and its own result is compared with the result of the entry below.
quiz:
  options: [stacks, binary-search, greedy]
  tell: >-
    Cut a row into a given number of parts, and each part costs something. Solve it for each beginning of the row and each number of parts.
thinking:
  limits: >-
    There are up to 20,000 climbs and 50 days, so 1,000,000 pairs of a beginning and a number of days. If you try all starts of the last day for each pair, this makes 10,000,000,000 steps. So each pair may only take a few steps on average.
  slow: >-
    For each number of days and each climb i, try all starts of the last day, and keep the hardest climb while you walk back.
  pattern: >-
    The hardest climb of the last day depends on where the day starts, but many starts share the same one. For such a group, only the lowest cost before it is important. When a new climb comes, all groups with lower climbs join into one.
  build: >-
    Work day by day. Keep an array with the best costs for the day before. For the new day, go through the climbs with an empty stack. The new climb begins with the cost just before it. While the top of the stack is not higher, take over its lowest cost if it is smaller, and pop. The result for this climb is the lowest cost plus the climb itself. If something is still on the stack, the result of the top is a second candidate. Then push the climb.
  corners: >-
    Each day needs at least one climb, so there is no plan if there are more days than climbs. A climb can be 0. With one day, the answer is the highest climb. The costs of impossible plans must stay infinite.
complexity:
  time: O(n × d)
  space: O(n)
  why: On each day, each climb is pushed once and popped at most once.
method:
  name: Groups with the same maximum
  spot:
    - Split a row into k parts
    - A part costs its largest value
    - The simple solution tries all starts of the last part
  steps:
    - Write down the simple recurrence.
    - Group the starts by the largest value.
    - Keep the groups on a falling stack with their best start.
    - A new value joins all smaller groups.
  why: >-
    Look at climb i as the end of the last day. The start of this day is either so late that climb i is the hardest one, or there is a higher climb in the day. In the first case, the start lies after the last higher climb, and these are exactly the groups that climb i has swallowed, plus the start right before i. So the cost is the lowest stored cost plus climb i. In the second case, the day contains the last higher climb t. All climbs between t and i are not higher than t, so they do not change the hardest climb. The cost is then the same as for a plan that ends at t, and the best of these is the result of t. The smaller one of the two cases is right. The stack always has the last higher climb on top, after the lower ones are gone.
ways:
  - name: Try all starts
    time: O(n² × d)
    note: Three loops. Good for testing.
  - name: Segment tree
    time: O(n × d × log n)
    note: Store best(j) plus the hardest climb for all starts j, and raise whole stretches when a new climb comes. More code, but no trick is needed.
  - name: Stack of groups
    time: O(n × d)
    note: Short and fast.
tips:
  - First write the slow recurrence and test it. Then ask which of its steps repeat the same work.
  - Whenever a maximum over a growing stretch appears in a recurrence, think of a falling stack.
  - Only two rows are needed, the day before and the current day.
twists:
  - change: You want the sum of the easiest climb of each day to be as large as possible.
    then: Turn all comparisons around. The stack rises then.
  - change: Not the sum counts, but the worst day.
    then: The worst day always contains the highest climb, so its cost is fixed, and every plan is equally good.
  - change: You may use any number of days, but each day costs an extra fee.
    then: You do not need the number of days any more. One row is enough, and the fee is added to each new day.
practice:
  name: Minimum Difficulty of a Job Schedule
  url: https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/
bug:
  hints:
    - In the first sample, the last climb is the hardest one. In the second sample, there is no plan at all.
    - There is one day with the climbs 5 and 1. What is the hardest climb if the day ends with the climb of 1?
  broken: 'now[i] = lowest + climbs[i]'
  fixed: 'now[i] = Math.min(lowest + climbs[i], higher)'
  why: The broken line forgets the days that contain a higher climb before this one. For them, the result of the last higher climb can simply be taken over.
---
A long trail has `n` climbs, one after another. You know how hard each of them is.

You want to walk the whole trail in exactly `d` days. The order of the climbs is fixed, and you cannot stop in the middle of a climb. On each day, you have to do at least one climb.

In the evening, your legs only remember the hardest climb of the day. So the pain of a day is the number of its hardest climb, and the pain of the trip is the sum over all days.

What is the smallest possible pain of the trip?

## Input

The first line has `n` and `d`. The second line has `n` numbers, the climbs in the order of the trail.

## Output

Print the smallest possible pain, or `-1` if the trail cannot be split into `d` days.

## Limits

- `1 ≤ n ≤ 20,000`
- `1 ≤ d ≤ 50`
- each climb is from `0` to `1,000,000,000`
