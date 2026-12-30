---
title: Tennis courts for the day
level: medium
topic: greedy
added: 2026-12-30T14:30:00+06:00
summary: A club has a few courts and many wishes for playing times. How many groups can play today?
time: 3
memory: 256
samples: 2
notes:
  - With one court, the groups from 1 to 3 and from 3 to 5 can play one after another. The group from 2 to 4 would overlap with both.
  - One court takes the groups from 1 to 4 and from 5 to 7. The other one takes the groups from 2 to 5 and from 5 to 9. The group from 3 to 8 gets no court, because two others are playing at that time.
hints:
  - Think about one court first. Which group should play first, so that the court is free again as soon as possible?
  - Go through the groups by the time when they stop. If a court is free for a group, it is never a mistake to let the group play.
  - Often several courts are free. If a group starts at 10, one court is free since 9 and another one since 6, which of them could be more useful for a later group?
quiz:
  options: [hashing, union-find, tries]
  tell: >-
    Stretches of time compete for a few places, and only their number counts. Sorting by the end and always keeping the more flexible court for later solves it.
thinking:
  limits: >-
    There are up to 200,000 groups but at most 100 courts. So for each group, you may look at all courts, which makes 20,000,000 steps.
  slow: >-
    Try each choice of groups and check whether too many of them play at the same time. With 200,000 groups, there are far too many choices.
  pattern: >-
    With one court, it is the well known question of the most stretches that do not overlap, solved by the earliest end. More courts need one more rule, which is the choice of the court.
  build: >-
    Sort the groups by their end. For each court, remember since when it is free, which is 0 in the beginning. For each group, look for the courts that are free at its start. Take the one that became free last, and note the end of the group there. If no court is free, the group cannot play.
  corners: >-
    A group may start at the very moment when another one stops. There can be more courts than groups. Several groups can have exactly the same times.
complexity:
  time: O(n log n + n × k)
  space: O(n)
  why: Sorting takes n log n steps. After that, each of the n groups looks at all k courts once.
method:
  name: Earliest end, tightest place
  spot:
    - Stretches of time and a few equal places
    - Only the number of accepted ones counts
    - All stretches are known before
  steps:
    - Sort the stretches by their end.
    - Remember since when each place is free.
    - Give each stretch the place that became free last before it starts.
    - Leave a stretch out if no place is free.
  why: >-
    Take a best plan and the first group, by its end, that your rule treats differently. If you accept the group and the plan does not, put it on your court in the plan and remove at most one group there that comes later. The later one ends no earlier, so nothing gets worse. If both accept it on different courts, swap everything after this moment between the two courts. Your court is free later than the other one was, so all later groups still fit. In this way, the best plan can be changed step by step into yours, without losing a group.
ways:
  - name: Try all choices
    time: O(2^n × n)
    note: Good for testing with up to about 12 groups.
  - name: Look at all courts for each group
    time: O(n log n + n × k)
    note: Short, and fast when there are few courts.
  - name: Keep the free times in a sorted set
    time: O(n log n)
    note: Needed when there can be as many courts as groups.
tips:
  - Decide first whether an end and a start at the same time overlap. This is the place where most mistakes happen.
  - Do not sort by the start or by the length. Both rules have small counterexamples.
  - Draw the groups as bars below each other. You can see the free courts at once.
twists:
  - change: Each group pays a different price.
    then: Counting is no longer enough. Use a table for one court, and a flow with prices for more.
  - change: All groups must play, and you may build new courts.
    then: Count how many groups play at the same moment. The largest number is the answer.
  - change: There are as many courts as groups can wish for, up to 200,000.
    then: Keep the times in a sorted set, and look for the largest one that is not above the start.
practice:
  name: Movie Festival II
  url: https://cses.fi/problemset/task/1632
bug:
  hints:
    - The samples are so simple that it does not matter which free court is taken.
    - A court is free since 2 and another one since 8. A group plays from 9 to 10, and the next one from 5 to 11. Which court should the first one take?
  broken: if (free[i] <= start && court < 0) court = i
  fixed: if (free[i] <= start && (court < 0 || free[i] > free[court])) court = i
  why: The broken line takes the first free court that it finds. If this is a court that has been free for a long time, a later group with an early start may find no court any more. The court that became free last is the least useful one for others, so use that one.
---
A small tennis club has `k` courts. For today, `n` groups have asked for a time to play. Each group names when it wants to start and when it stops. It needs one court for the whole time, and it does not matter which one.

Two groups can use the same court if one of them stops before the other one starts, or at the same moment.

The club wants to make as many groups as possible happy. How many groups can play?

## Input

The first line has `n` and `k`. Each of the next `n` lines has two numbers, the start and the end of a group.

## Output

Print the largest number of groups that can play.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ k ≤ 100`
- `0 ≤ start < end ≤ 1,000,000,000`
