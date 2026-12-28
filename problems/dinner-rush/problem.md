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
method:
  name: Take what waits for nothing
  spot:
    - Some things must come before others
    - You need a valid order, or the longest chain
    - A circle makes the task impossible
  steps:
    - Count for each job how many others it waits for.
    - Put every job with the count `0` into a list.
    - Take the jobs from the list one by one. Pass the end time on to each follower and lower its count.
    - When a count reaches `0`, add that job to the list. If the list ends too early, there is a circle.
  why: >-
    A job enters the list only when all jobs before it have passed on their end times. So its start time is final. Each job starts as early as the rules allow, and no plan can beat that. The jobs of a circle wait for each other, so none of them ever enters.
ways:
  - name: Repeat all rules until nothing changes
    time: O(n × m)
    note: Fine for a few thousand rules.
  - name: A deep search that remembers finished jobs
    time: O(n + m)
    note: Also good, but long chains can break recursion.
  - name: Take free jobs from a list
    time: O(n + m)
    note: No recursion, and it finds circles by itself.
tips:
  - Draw every rule as an arrow from the first job to the second. Most mistakes are arrows in the wrong direction.
  - The answer is the latest end of any job, not the end of the last job in the list.
  - The same rule can appear twice. Then it is counted twice and lowered twice, and everything still fits.
twists:
  - change: Which jobs may not start a minute late
    then: Run the same walk backwards from the end. A job is critical when its earliest and its latest start are equal.
  - change: The smallest order by number
    then: Use a heap in place of the list, so that you always take the free job with the lowest number.
  - change: Count the different orders of steps from start to end
    then: Pass on the number of ways in place of the time, and add them up.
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

- `2 ≤ n ≤ 200,000`
- `1 ≤ m ≤ 200,000`
- A rule always names two different jobs
- Every job takes between `1` and `1,000,000` minutes
