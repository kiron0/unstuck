---
title: Repairs before the holidays
level: hard
topic: bitmask-dp
added: 2027-01-01T16:18:00+06:00
summary: Some repairs must wait for others, and each day has room for only a few. How many days are needed?
time: 2
memory: 256
samples: 2
notes:
  - On the first day, repairs 1 and 2 are done. Repair 3 waits for both of them, so it is done on the second day. Repair 4 follows on the third day.
  - Repair 3 must be done on the first day, because 4 and 5 wait behind it. One way is 1 and 3, then 2 and 4, then 5. If you begin with 1 and 2, you need four days.
hints:
  - There are at most 15 repairs. What do you need to know on a certain morning to plan all the rest? Does it matter on which day each repair was done?
  - Only the set of finished repairs matters. How many such sets are there? Which repairs can be done next?
  - If more repairs are ready than fit into a day, try every full choice of them. Go through the sets in waves, one wave for each day, until all repairs are done.
quiz:
  options: [greedy, graphs, heaps]
  tell: >-
    There are very few items, and a simple rule for the order can fail. The set of finished items says everything about the past, and there are only some thousands of such sets.
thinking:
  limits: >-
    There are at most 15 repairs, so there are at most 32,768 sets of finished ones. For each set, all choices for one day can be tried. This is small enough, while trying all orders would be 1,307,674,368,000 ways.
  slow: >-
    Give each repair a day in all possible ways, and check if the plan is allowed.
  pattern: >-
    A rule like "first the repair with the longest chain behind it" looks good, but nobody knows a simple rule that is always right when a day has a limit. With so few items, you can go through all sets instead.
  build: >-
    Write each set of finished repairs as a number with one bit for each repair. Start with the empty set. In each wave, take all sets of this wave. For each one, find the repairs that are not done and whose earlier ones are all done. If at most k are ready, do all of them. Otherwise, try each choice of exactly k. Put each new set into the next wave, but only once. The number of waves until the full set is the answer.
  corners: >-
    A repair can wait for several others, and all of them must be finished on earlier days. There may be no rules at all. The limit k can be larger than the number of repairs. The same rule can be given only once, and there are no circles.
complexity:
  time: O(3ⁿ)
  space: O(2ⁿ)
  why: For each set, the parts of the ready repairs are tried. All sets with all parts of the rest together are 3ⁿ pairs, and only few of them come up.
method:
  name: Waves over sets of finished items
  spot:
    - There are at most about 15 to 20 items
    - Items wait for other items
    - Only a few items fit into one round
  steps:
    - Write a set of finished items as a number.
    - Find all items that are ready.
    - Try each full choice for the next round.
    - Count the waves until all items are done.
  why: >-
    Two plans that have finished the same set can continue in exactly the same ways. So it is enough to keep each set once, at the earliest day on which it can be reached. The waves do just that, because each wave holds the sets that are reached after one more day. It is also enough to try full days. If a day has free room and another repair is ready, you can move this repair to this day. No other repair has to wait longer because of this, and no later day gets fuller. So some best plan has only full days, or days on which all the ready repairs are done.
ways:
  - name: Try all days for all repairs
    time: O(nⁿ)
    note: Only for very few repairs. Good for testing.
  - name: Longest chain first
    time: O(n + m)
    note: Fast, but not always right when a repair waits for several others.
  - name: Waves over sets
    time: O(3ⁿ)
    note: Always right. Fine for up to about 16 repairs.
tips:
  - Keep for each repair the set of all repairs it waits for, as bits. Then one comparison tells if it is ready.
  - All parts of a set of bits can be listed with one line, part = (part - 1) & set.
  - Mark a set when you put it into the next wave, not when you take it out. Otherwise it gets in many times.
twists:
  - change: There is no limit for one day.
    then: Do everything that is ready on each day. The answer is the length of the longest chain.
  - change: There are 100,000 repairs, and each one waits for at most one other.
    then: Now the longest chain first is right. Use a heap with the length of the chain behind each repair.
  - change: Repairs take different numbers of hours, and a day has a number of hours.
    then: The waves stay the same. But now a choice for a day is allowed if its hours together fit into the day.
practice:
  name: Parallel Courses II
  url: https://leetcode.com/problems/parallel-courses-ii/
bug:
  hints:
    - In the samples, the repairs that another one waits for are all done on the same day.
    - Repair 4 waits for 1 and 3, and 3 waits for 2. After the first day, 1 and 2 are done. Is repair 4 ready?
  broken: 'const ready = before[job] === 0 || (done & before[job]) !== 0'
  fixed: 'const ready = (done & before[job]) === before[job]'
  why: All earlier repairs must be done, not just one of them. The broken line starts a repair too soon.
---
There are `n` repairs to do in an old house before the holidays. Each repair takes one day, and the workers can do up to `k` repairs on the same day.

Some repairs must wait for others. There are `m` rules, and a rule `a b` says that repair `a` must be done on an earlier day than repair `b`. The rules never form a circle.

What is the smallest number of days for all repairs?

## Input

The first line has `n`, `m` and `k`. Each of the next `m` lines has a rule `a b`.

## Output

Print the smallest number of days.

## Limits

- `1 ≤ n ≤ 15`
- `0 ≤ m ≤ n × (n - 1) / 2`
- `1 ≤ k ≤ 15`
- `1 ≤ a, b ≤ n`, and no rule is given twice
