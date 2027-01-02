---
title: Practice plans for a very long time
level: hard
topic: fast-powers
added: 2027-01-02T09:12:00+06:00
summary: One free day at most, and never three short days in a row. How many plans for n days are there?
time: 1
memory: 256
samples: 2
notes:
  - There are 9 ways for two days without any rule. Only the plan with two free days is not allowed.
  - Of the 27 plans, 7 have more than one free day, and one plan has three short days.
hints:
  - Suppose you have a plan for the first days and want to add one more day. What do you have to know about the plan so far?
  - You only need two things. Was there a free day already? And how many short days are at the end? How many different situations are this?
  - From day to day, the numbers for these six situations change in the same way. So the change is a table, and the same table is used n times. How can you do this for a gigantic n?
quiz:
  options: [dynamic-programming, number-theory, backtracking]
  tell: >-
    There are only a few situations, and the same step is repeated a gigantic number of times. So the step is written as a table and squared again and again.
thinking:
  limits: >-
    There can be 1,000,000,000,000 days, so even a loop over the days is too slow. But there are only six situations, and n can be halved about 40 times.
  slow: >-
    Go through all plans with full, short and free days, and check the rules.
  pattern: >-
    The future depends only on the situation today. A step from day to day is the same table each time.
  build: >-
    Number the situations by "was there a free day" and "how many short days are at the end". For each situation, write down where the three kinds of days lead. A full day sets the short days to 0. A short day adds one, but there may not be three. A free day is only allowed if there was none, and it also sets the short days to 0. This gives a table with 6 rows and 6 columns. Compute its power n by squaring. Then add up the row of the first situation, because every situation is fine at the end.
  corners: >-
    A free day breaks a row of short days too. All six situations count at the end, and not only some of them. Use remainders in each multiplication, and take care that the products fit.
complexity:
  time: O(6³ × log(n))
  space: O(6²)
  why: Joining two tables takes 6 × 6 × 6 steps, and this is done at most 80 times.
method:
  name: Situations and a table of steps
  spot:
    - Long rows are counted with simple rules
    - Only a few things about the past matter
    - The length is gigantic
  steps:
    - List the situations.
    - Write one step as a table.
    - Compute the power of the table by squaring.
    - Add up the situations that are allowed at the end.
  why: >-
    The rules only look at the number of free days and at the last short days. So two plans in the same situation can be continued in exactly the same ways. Let the table have at row a and column b the number of ways to get from situation a to situation b with one day. Then the product of two tables counts the ways with the days of both, because each way has exactly one situation in between, and all of them are added up. So the power n of the table counts the ways with n days. And since the product does not depend on how the factors are grouped, squaring gives the same result as n single steps.
ways:
  - name: All plans
    time: O(3ⁿ)
    note: For up to about 12 days. Good for testing.
  - name: Day by day
    time: O(n)
    note: Keep six numbers and update them each day. This is best for up to about 10,000,000 days.
  - name: Powers of the table
    time: O(6³ × log(n))
    note: The same six numbers, but with about 80 multiplications of tables.
tips:
  - To count rows with rules, ask what the next item needs to know about the past.
  - If a step is the same each time and n is gigantic, write it as a table and use fast powers.
  - Check your table with small n and a program that goes through all plans.
twists:
  - change: At most two free days are allowed.
    then: Then there are nine situations. Everything else stays the same.
  - change: The plan is repeated, so the last days and the first ones are neighbours.
    then: Fix how many short days are at the start, and count for each case.
  - change: There is no rule about free days.
    then: Three situations are enough.
practice:
  name: Student Attendance Record II
  url: https://leetcode.com/problems/student-attendance-record-ii/
bug:
  hints:
    - In the samples, the plans are too short to show the problem.
    - Think of the plan "short, free, short, short". Is it allowed? Does the broken code count it?
  broken: 'if (free === 0) step[from][3 + short]++'
  fixed: 'if (free === 0) step[from][3]++'
  why: A free day breaks the row of short days. In the broken line, the short days before it still count, so some good plans are lost.
---
You want to learn the piano and make a plan for the next `n` days. For each day, there are three choices. It can be a full day, a short day or a free day.

Your teacher has two rules:

- In the whole plan, there is at most one free day.
- There are never three short days directly one after the other.

How many different plans are possible?

## Input

The first line has `n`.

## Output

The number can be very large. Print its remainder when you divide it by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 1,000,000,000,000`
