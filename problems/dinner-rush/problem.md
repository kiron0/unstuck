---
title: Dinner rush
level: medium
topic: graphs
added: 2026-12-28T15:45:00+06:00
summary: Some kitchen jobs must wait for others. With enough cooks, how soon can the whole dinner be ready?
time: 2
memory: 256
samples: 2
notes:
  - Jobs 1 and 2 start at once. Job 3 waits for the slower one and runs from minute 5 to 9. Job 4 ends at minute 12.
  - Each job waits for the other one, so neither can start.
hints:
  - Which jobs can start in the very first minute? What changes when one of them is done?
  - Count for each job how many others it still waits for. A job is free when its count drops to zero.
  - Take free jobs one by one. When a job ends, tell every job that waits for it, and remember the latest end time it has heard of. That is when it can start.
quiz:
  options: [greedy, union-find, shortest-paths]
  tell: >-
    Some things must come before others. Rules like that are arrows in a graph, and taking whatever has no open rule left gives a valid order.
thinking:
  limits: >-
    200,000 jobs and 200,000 rules. You may touch every job and every rule a few times. Going through all rules again for each job is too slow.
  slow: >-
    Go through all rules and push start times back until nothing changes. A long chain of jobs in a bad order needs a full round for every single link.
  pattern: >-
    "This before that" is an arrow. If you handle jobs in an order that respects all arrows, each job is final the moment you reach it. You can find that order while you go, by always taking a job that waits for nothing.
  build: >-
    Keep the number of open rules for each job and its earliest start. Put all jobs with no open rules in a list. For each job in the list, the end is start plus duration. Pass that end on along its arrows, and add every job whose count reaches zero.
  corners: >-
    A job has to wait for the slowest job before it, not for the last one you happened to look at. If the list ends before all jobs were in it, the rest wait for each other in a circle, and the answer is `-1`.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: Every job is taken once, and every rule is followed once.
practice:
  name: Course Schedule II
  url: https://leetcode.com/problems/course-schedule-ii/
bug:
  hints:
    - In the first sample, the slow job reports last. Swap the times of jobs 1 and 2.
    - A job waits for two others. Which of the two end times counts?
  broken: start[next] = end
  fixed: start[next] = Math.max(start[next], end)
  why: The broken line keeps only the end time that was reported last. A job must wait until all jobs before it are done, so the latest end time counts.
---
A kitchen has `n` jobs to do for one big dinner. Job `i` takes `t` minutes. Some jobs can only start once another job is finished: the sauce needs the chopped onions.

There are enough cooks, so any number of jobs can run at the same time. Find the earliest minute at which all jobs are done.

## Input

The first line has `n` and `m`. The second line has the time of each job. Each of the next `m` lines has `a` and `b`: job `a` must be finished before job `b` starts.

## Output

Print the earliest minute at which everything is done, or `-1` if it can never be done.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ m ≤ 200,000`
- Every job takes between `1` and `1,000,000` minutes
