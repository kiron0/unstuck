---
title: Strength of every rope team
level: hard
topic: prefix-sums
added: 2027-01-02T07:18:00+06:00
summary: A team is as strong as its sum times its weakest climber. What do all teams in a row add up to?
time: 2
memory: 256
samples: 2
notes:
  - The single climbers give 16, 4, 4 and 1, which is 25. The pairs give 12, 8 and 3, which is 23. The teams with three climbers give 16 and 5, and all four together give 9. The sum is 78.
  - There is only one team, and its strength is 7 × 7.
hints:
  - Do not go through the teams. Go through the climbers, and ask for each one in which teams this climber is the weakest. What do these teams look like?
  - Such a team begins somewhere on the left and ends somewhere on the right, before a weaker climber comes. So you need the sum of the sums of all these teams. Write the sum of a team as the difference of two running totals.
  - Each end is joined with every possible start, and each start with every possible end. So you need sums of running totals over a stretch. How can you get those quickly?
quiz:
  options: [stacks, segment-trees, two-pointers]
  tell: >-
    Sums of very many stretches are needed. Running totals give one of them, and running totals of the running totals give many at once.
thinking:
  limits: >-
    With 100,000 climbers, there are about 5,000,000,000 teams. Each climber needs an answer in a few steps.
  slow: >-
    Go through all starts and ends, and keep the sum and the weakest climber.
  pattern: >-
    Two ideas work together. A stack finds the area where a climber is the weakest. Running totals of running totals add up all sums in this area.
  build: >-
    For each climber i, find the nearest weaker one on the left, and the nearest one on the right who is weaker or equal. The teams begin after the left one and end before the right one. Let P be the running totals, and let Q be the running totals of P. The sum over all these teams is the number of starts times the sum of P over all ends, minus the number of ends times the sum of P over all starts. Both sums of P are differences in Q. Multiply by the strength of climber i and add it to the answer.
  corners: >-
    If two climbers in a team are equally weak, the team must be counted only once. So use "weaker" on one side and "weaker or equal" on the other one. The running totals of running totals get very large. If you use remainders, a difference can become negative.
complexity:
  time: O(n)
  space: O(n)
  why: The stack handles each climber once, and each area needs four look-ups.
method:
  name: Count for the smallest item, with totals of totals
  spot:
    - Every stretch counts
    - The smallest value is multiplied with the sum
    - Going through all stretches is too slow
  steps:
    - Give each stretch to its smallest item.
    - Find the area of each item with a stack.
    - Write sums as differences of running totals.
    - Add up running totals with another running total.
  why: >-
    Each team has a weakest climber. If there are several, take the last one of them. This climber has no weaker one on the left inside the team, and no weaker or equal one on the right. So each team belongs to exactly one climber, and the teams of climber i are all pairs of a start in the left area and an end in the right area. The sum of a team is P at its end minus P at its start. If you add this over all pairs, each end is used once for each start, and each start is used once for each end. This gives the formula. Since Q has the sums of P, both parts are known at once.
ways:
  - name: All teams
    time: O(n²)
    note: Fix the start, and move the end while you keep the sum and the weakest climber. Good for testing.
  - name: Halve the row
    time: O(n × log(n))
    note: Count the teams that cross the middle with sorted halves. This works too, but it is much longer.
  - name: Stack and totals of totals
    time: O(n)
    note: Each climber needs one line of arithmetic.
tips:
  - For a sum over all stretches with a smallest value, go through the items and not through the stretches.
  - With equal values, decide who owns a stretch. Use a strict comparison on only one side.
  - If you need sums of running totals, build running totals of them as well.
twists:
  - change: Only the weakest climber counts, and not the sum.
    then: Multiply each value by the number of starts and the number of ends. Q is not needed.
  - change: The strongest climber is used in place of the weakest one.
    then: Turn the comparison around in the stack. The rest stays the same.
  - change: You look for the strongest team and not for the sum of all.
    then: For each weakest climber, the largest possible team is best. Take the full area.
practice:
  name: Sum of Total Strength of Wizards
  url: https://leetcode.com/problems/sum-of-total-strength-of-wizards/
bug:
  hints:
    - In the samples, nobody has a weaker climber on the left.
    - Take the climbers 1 and 2. In which teams is the second climber the weakest?
  broken: 'const starts = BigInt(i + 1)'
  fixed: 'const starts = BigInt(i - left[i])'
  why: A team of climber i must begin after the nearest weaker climber on the left. The broken line counts all starts from the beginning of the row.
---
On a mountain, `n` climbers stand in a row. Each one has a strength.

A rope team is made of climbers who stand directly next to each other. It can also be a single climber. The strength of a team is the sum of the strengths of all its climbers, multiplied by the strength of its weakest climber.

Look at every possible rope team in this row. What is the sum of the strengths of all teams?

## Input

The first line has `n`. The second line has the `n` strengths.

## Output

The sum can be very large. Print its remainder when you divide it by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 100,000`
- each strength is from `1` to `1,000,000,000`
