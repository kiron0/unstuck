---
title: The fairest plan for the tea stall
level: hard
topic: network-flow
added: 2027-01-02T21:18:00+06:00
summary: Helpers can work only on some days. What is the smallest limit of days for one person that works?
time: 1
memory: 256
samples: 2
notes:
  - There are 2 + 1 + 2 + 1 = 6 places to fill and three helpers, so somebody works on at least 2 days. Helpers 1 and 2 take day 1, helpers 1 and 3 take day 3, helper 3 takes day 2, and helper 2 takes day 4.
  - Only helper 1 can work on days 1 and 2. Helper 2 takes day 3.
hints:
  - First forget the word "fairest". If nobody may work on more than 2 days, how do you find out if all places can be filled?
  - Draw each helper and each day as a point, and let people flow from the helpers to the days. Where do you write the limit of 2, and where do you write how many people a day needs?
  - If a limit is too small, do you have to start again with the next one? What happens to the old plan when everybody may work one day more?
quiz:
  options: [greedy, bitmask-dp, union-find]
  tell: >-
    Places must be filled by people who each have a limit, and not everybody can take every place.
thinking:
  limits: >-
    There are up to 100 helpers and 100 days, so there are at most 10,000 possible pairs and 1,000 places. This is a small network, and even many searches in it are fast.
  slow: >-
    Try all groups of helpers for each day, and keep the plan where the busiest person works the least.
  pattern: >-
    A limit that works stays good if it gets larger. And for one limit, the question is a flow.
  build: >-
    Make a start, a point for each helper, a point for each day, and an end. The link from the start to a helper has the size of the limit. A link from a helper to a day has size 1 if this helper can work then. The link from a day to the end has the size that this day needs. If the flow fills all places, the limit works. Begin with limit 1 and send as much as possible. If places are left, give each link from the start one more unit, and go on with the flow that you have. The first limit that fills everything is the answer. If even limit n is not enough, print -1.
  corners: >-
    A day can need more people than are free on it, and then no limit helps. The same person cannot fill two places on one day. Some helpers may not work at all.
complexity:
  time: O((p + n) × n × m)
  space: O(n × m)
  why: Each search that finds a way fills one of the p places, and for each limit, one search finds nothing.
method:
  name: Raise the limit and keep the flow
  spot:
    - The largest load should be as small as possible
    - Each item can go only to some of the people
    - A plan for a fixed limit is a flow
  steps:
    - Write the limit on the links from the start.
    - Fill as much as possible.
    - Raise the limit by 1 and go on.
    - Stop when everything is filled.
  why: >-
    A plan where nobody works more than L days is the same as a flow for the limit L. Each unit goes from the start to a helper, to a day on which this helper can work, and to the end. The sizes of the links say exactly what the rules say. So all places can be filled if and only if the largest flow is the number of places. Searching for more ways always reaches the largest flow, no matter from which flow you begin. This is the reason why you can keep the old flow after the limit goes up, because it is still allowed. The limits are tested from small to large, so the first one that works is the smallest one. A limit above n changes nothing, because there are only n days.
ways:
  - name: All groups for each day
    time: O(2ᵐⁿ)
    note: Only for very few helpers and days.
  - name: Guess the limit by halving
    time: O(log(n) × p × n × m)
    note: A new flow for each guess. This is good if the limit can be huge.
  - name: Raise the limit step by step
    time: O((p + n) × n × m)
    note: Needs one flow in total, and no work is thrown away.
tips:
  - For the smallest possible largest value, first ask if a fixed value works.
  - Put every rule on exactly one link. Then check for each link which sentence of the story it stands for.
  - A flow stays allowed if links get larger, so you can go on from there.
twists:
  - change: Each helper has an own limit that cannot change.
    then: Write these limits on the links from the start and compute one flow.
  - change: Each helper must work at least once.
    then: Begin with one day for each helper. Later searches can swap days, but they never leave a helper without one.
  - change: Working on two days in a row is not allowed.
    then: This rule speaks about pairs of days and does not fit on a link. In general, the question becomes very hard.
practice:
  name: RA Duty Scheduler
  url: https://open.kattis.com/problems/dutyscheduler
bug:
  hints:
    - In the samples, there are enough different helpers for each day.
    - Day 1 needs 2 people, but only helper 1 can come then. Day 2 needs 1 person, and helper 2 can come. What should the answer be?
  broken: 'for (const day of days) connect(helper, people + day, needs[day - 1])'
  fixed: 'for (const day of days) connect(helper, people + day, 1)'
  why: One person can fill only one place on a day. With a larger link, the same helper is counted two or more times on the same day.
---
A tea stall is open for `n` days. On day `i`, it needs exactly `aᵢ` different helpers.

There are `m` helpers, and each of them has a list of the days on which they can come.

You want a fair plan. The helper who works on the most days should work on as few days as possible. On how many days does this helper work in the best plan?

## Input

The first line has `n` and `m`. The second line has the `n` numbers `aᵢ`. Then `m` lines follow, one for each helper. Each one begins with the number of days on this list, and then the days follow.

## Output

Print the smallest possible number of days for the busiest helper. If there is no plan at all, print `-1`.

## Limits

- `1 ≤ n, m ≤ 100`
- `1 ≤ aᵢ ≤ 10`
- each helper has at least one day on the list, and no day twice
