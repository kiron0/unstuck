---
title: Only the time on this job
level: medium
topic: stacks
added: 2027-01-01T05:21:00+06:00
summary: Each new job interrupts the one before. How much time went into each job itself, without the interruptions?
time: 2
memory: 256
samples: 2
notes:
  - Job 1 runs from 0 to 3 and from 8 to 10. In between, job 2 runs from 3 to 8. This gives 5 minutes for each of them.
  - Job 3 interrupts job 2, and job 2 interrupts job 1. Nobody works on job 4.
hints:
  - Look at the time between two notes that follow each other. How many jobs get this time?
  - Only one, the job that was started last and is not finished. When it is finished, which job goes on?
  - Keep the open jobs on a stack. At each note, give the time since the last note to the job on top. Then push the new job, or pop the finished one.
quiz:
  options: [queues, prefix-sums, linked-lists]
  tell: >-
    What was started last is finished first, and then the one before goes on. Such nested things belong on a stack.
thinking:
  limits: >-
    There are up to 200,000 notes, and the open jobs can be nested 100,000 deep. The times go up to 1,000,000,000, so do not go through the minutes.
  slow: >-
    For each job, take the whole time from its start to its end, and subtract the time of all jobs that lie directly inside. To find those, walk through all notes in between.
  pattern: >-
    The notes cut the day into pieces, and in each piece, exactly one job is active, or none. So you do not need to subtract anything. You only have to know who is active, and that is always the top of the stack.
  build: >-
    Keep a stack of open jobs, a total for each job, and the time of the last note. For each note, first look at the stack. If a job is on top, add the time since the last note to its total. Then remember the time of this note. At last, push the new job, or pop the top.
  corners: >-
    Sometimes, no job is open, and this time belongs to nobody. The same job can be started again later, or even while it is already open. Its times are added up. Several notes can have the same time.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: Each note is one step, and each job is pushed and popped once for each start.
method:
  name: Give each piece of time to the top
  spot:
    - Things start and end, one inside the other
    - The own share of each thing is asked
    - The events are sorted by time
  steps:
    - Cut the time at all events.
    - Give each piece to the thing on top of the stack.
    - Remember the time of the event.
    - Push or pop.
  why: >-
    Between two notes, nothing changes. So the stack stays the same for the whole piece, and its top is the job that was started last and is not finished. By the rules, this is the one that is worked on. So each piece is given to the right job, or to none if the stack is empty. Each minute of the day lies in exactly one piece, and it is counted once. When a job is finished, the pop brings back the job that was interrupted by it. This one is active again from the next piece on, and that is just what happens on the desk.
ways:
  - name: Subtract the inner jobs
    time: O(m²)
    note: Good for testing.
  - name: Subtract while popping
    time: O(n + m)
    note: When a job ends, add its whole time to its total, and subtract it from the job below.
  - name: Pieces of time
    time: O(n + m)
    note: Nothing is subtracted, so it is harder to make a mistake.
tips:
  - When events cut the time, always do two things in this order. First close the old piece, and then change the state.
  - Remember the time at every event, even if nobody was active.
  - Programs that measure the speed of functions work in the same way. This is called the own time of a function.
twists:
  - change: The whole time of a job counts, with all interruptions.
    then: Remember on the stack when each job was started. At the end, add the difference. Be careful if a job is open twice.
  - change: The end notes also name the job, and there can be mistakes in the list.
    then: Compare the name with the top of the stack. If they differ, or if the stack is empty, the list is wrong.
  - change: Two people share the list.
    then: Give each person an own stack and an own last time.
practice:
  name: Exclusive Time of Functions
  url: https://leetcode.com/problems/exclusive-time-of-functions/
bug:
  hints:
    - In the samples, the first job starts at 0, and there is always an open job until the end.
    - The first note is at 5. How long has the first job been worked on when it ends at 7?
  broken: 'if (open.length > 0) last = time'
  fixed: 'last = time'
  why: If no job is open, the broken line does not move the time on. Then the break before a job is counted as work.
---
You want to know where the time goes at your desk. There are `n` different jobs. When you start a job, you write a note, and when you finish it, you write one too.

Often, a new job comes in between. Then you leave the current one, work on the new one until it is finished, and go back to the one you left. The new job can be interrupted in the same way. So you always work on the job that you started last and that is not finished.

If no job is open, you have a break.

How many minutes did you really work on each job, without the time for other jobs that came in between?

## Input

The first line has `n` and the number of notes `m`. Each of the next `m` lines has two numbers `t` and `j`. The note was written at minute `t`. If `j` is above `0`, you start job `j`. If `j` is `0`, you finish the job that you are working on.

The notes are sorted by time. At the end, all jobs are finished. The same job can be started more than once.

## Output

Print `n` numbers in one line, the minutes for the jobs `1` to `n`.

## Limits

- `1 ≤ n ≤ 200,000`
- `2 ≤ m ≤ 200,000`
- `0 ≤ t ≤ 1,000,000,000`
