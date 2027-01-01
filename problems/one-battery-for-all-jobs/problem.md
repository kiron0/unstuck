---
title: One battery for all jobs
level: medium
topic: greedy
added: 2027-01-01T19:14:00+06:00
summary: Each job uses energy, but needs more than that to start. With how little can you do all of them?
time: 2
memory: 256
samples: 2
notes:
  - With 9 units, do the second job first. It needs 9 and uses 3, so 6 units are left. The first job needs 4 and uses 2, and then the last one needs 3 and uses 3. With 8 units, the second job can never start.
  - There is only one job, and it needs 10 units to start.
hints:
  - Suppose the order is fixed. How do you find the smallest amount for it? It is easier to start with the last job.
  - Take only two jobs and compare both orders. For which job is the amount that is needed but not used larger? Should it come early or late?
  - Sort the jobs by the difference between what they need and what they use. The jobs with the largest difference come first.
quiz:
  options: [heaps, binary-search, dynamic-programming]
  tell: >-
    The order of the jobs is free, and two neighbours in the order can be compared alone. This leads to a fixed rule for sorting.
thinking:
  limits: >-
    There are up to 200,000 jobs. Trying orders is impossible, but sorting once is fast.
  slow: >-
    Try all orders and compute the needed amount for each one.
  pattern: >-
    The part that a job needs but does not use is only borrowed for a moment. It is best to borrow much while the battery is still full.
  build: >-
    Sort the jobs so that the largest difference between need and use comes first. Then go through them from the last to the first. Let a be the amount that the later jobs need together. Before a job with use u and need r, you need at least a + u, so that enough is left for the later ones. You also need at least r. So the new amount is the larger one of both.
  corners: >-
    A job can use everything that it needs, so its difference is 0. The sum can be larger than a usual whole number in some languages. Jobs with the same difference can be done in any order. Sorting by the need alone is wrong.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes the most time, and after it each job is looked at once.
method:
  name: Sort by comparing two neighbours
  spot:
    - All items must be done, in a free order
    - Each item changes one amount
    - The order decides about the result
  steps:
    - Write down the result for two items in both orders.
    - Find the value that decides which order is better.
    - Sort all items by this value.
    - Compute the answer from the back.
  why: >-
    Look at two jobs that are done one right after the other, and let a be the amount needed after them. If job 1 comes first, you need the largest of r1, r2 + u1 and a + u1 + u2. In the other order, it is the largest of r2, r1 + u2 and a + u1 + u2. Now let r1 - u1 be at least as large as r2 - u2. Then r2 + u1 is at most r1 + u2, and r1 is at most r1 + u2. So the first order never needs more than the second one. Any order can be turned into the sorted one by changing such neighbours, and the amount never grows. So the sorted order is a best one.
ways:
  - name: Try all orders
    time: O(n × n!)
    note: For about 8 jobs. Good for testing.
  - name: Guess the amount and check
    time: O(n log n)
    note: With the jobs in sorted order, play through the day for a guessed amount. It works, but the guess is not needed.
  - name: Sort and go from the back
    time: O(n log n)
    note: One pass gives the exact amount.
tips:
  - If the order is free, first solve the problem for two items. The comparison often shows the rule.
  - Questions about a smallest start are easier from the end, because there you know that 0 is enough.
  - Before you trust a rule for sorting, test it against all orders on small inputs.
twists:
  - change: Some jobs charge the battery instead of using it.
    then: Do the charging jobs first, those with the smallest need at the beginning. Then sort the others as here.
  - change: You have a fixed amount and want to do as many jobs as possible.
    then: Use the same order, and decide for each job with a table or a heap if it is taken.
  - change: Some jobs must be done before others.
    then: Sorting alone is not enough any more. For trees, neighbouring jobs can be joined into one job step by step.
practice:
  name: Minimum Initial Energy to Finish Tasks
  url: https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/
bug:
  hints:
    - In the samples, the job with the largest need also has the largest difference.
    - One job uses 1 and needs 5, another one uses 6 and needs 7. How much do you need in each order?
  broken: 'jobs.sort((a, b) => a.need - b.need)'
  fixed: 'jobs.sort((a, b) => a.need - a.use - (b.need - b.use))'
  why: What counts is how much of the need is given back after the job. The broken line looks only at the need, so a job that uses almost everything can come too early.
---
A robot has `n` jobs to do with one battery, and it cannot be charged in between. Job `i` uses `u` units of energy. But the robot starts a job only if the battery has at least `r` units at this moment. The value `r` is never smaller than `u`.

The robot can do the jobs in any order. With how many units must the battery be filled at least, so that all jobs can be done?

## Input

The first line has `n`. Each of the next `n` lines has `u` and `r` for one job.

## Output

Print the smallest amount of energy at the beginning.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ u ≤ r ≤ 1,000,000,000`
