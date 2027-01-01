---
title: All trips on one ticket
level: hard
topic: fast-powers
added: 2027-01-01T12:22:00+06:00
summary: Count all trips from town 1 to town n with at most k bus rides, where k can be gigantic.
time: 3
memory: 256
samples: 2
notes:
  - The trips are 1, 3 with one ride and 1, 2, 3 with two rides.
  - Two bus lines go from town 1 to town 2, and they make two different trips.
hints:
  - Forget the words "at most" for a moment. Let a table say for each pair of towns how many trips there are with exactly x rides. How do you get the table for 2x rides?
  - A trip with 2x rides has some town in its middle. So multiply the ways before and after it, and add up over all middle towns. This is how tables are multiplied. Now, how do you add up all lengths from 0 to k?
  - Add one extra place. It can be entered from town n, and you can stay there with each further step. Then a trip that arrives early simply waits there.
quiz:
  options: [dynamic-programming, graphs, shortest-paths]
  tell: >-
    The same small step is repeated a gigantic number of times, and ways are counted. So write the step as a table, and double it.
thinking:
  limits: >-
    There are at most 60 towns, but k can be 1,000,000,000,000,000. So going step by step is impossible. But doubling reaches this number after 50 rounds, and each round multiplies two tables with about 61 × 61 × 61 = 227,000 steps.
  slow: >-
    For each number of rides from 0 to k, keep the number of trips that end in each town. Add up the numbers for town n.
  pattern: >-
    The number of trips with x + y rides follows from those with x rides and those with y rides. So the powers of one table hold everything. And "at most" becomes "exactly" if arriving early is followed by waiting.
  build: >-
    Write into the table how many bus lines go from a to b. Add the waiting place, with one way from town n to it and one way from it to itself. Then every trip with at most k rides becomes exactly one walk with k + 1 steps from town 1 to the waiting place. Start with a row that has a 1 at town 1. For each binary digit of k + 1 that is 1, multiply the row by the current table. After each digit, multiply the table by itself.
  corners: >-
    The number of steps is k + 1 and not k, because moving to the waiting place takes one step. A trip may pass town n and go on, and it may come back later. Products of two remainders do not fit exactly into normal numbers in TypeScript, so split one of them.
complexity:
  time: O(n³ × log k)
  space: O(n²)
  why: Each binary digit of k needs one product of two tables. The row needs only n² steps for each digit.
method:
  name: Powers of a step table, with a waiting place
  spot:
    - The same step is repeated a gigantic number of times
    - There are only a few places
    - All lengths up to k should count
  steps:
    - Write one step as a table.
    - Add a place for everything that is finished.
    - Square the table again and again.
    - Use the powers that the binary digits of the length ask for.
  why: >-
    A walk with x + y steps is a walk with x steps to some place m, and then one with y steps from m. Walks with different m are different. So the numbers add up over all m, and this is exactly the product of the two tables. That is why the table multiplied x times by itself counts all walks with x steps. Now take a trip with j rides, where j is at most k. After it, one step leads to the waiting place, and the other k - j steps stay there. This gives exactly one walk with k + 1 steps. In the other direction, each walk to the waiting place enters it exactly once, and it must come from town n. So the part before is a trip with at most k rides. Nothing is counted twice, and nothing is missing.
ways:
  - name: Ride by ride
    time: O(k × m)
    note: With m bus lines. Good for testing with a small k.
  - name: Halve the sum
    time: O(n³ × log k)
    note: The sum of the powers up to 2x is the sum up to x, plus this sum times the power x. It works, but it needs more products.
  - name: Waiting place
    time: O(n³ × log k)
    note: The sum is hidden in the table, and the usual powers are enough.
  - name: Long rule
    time: O(n² × log k + n × m)
    note: The results for k = 0, 1, 2 and so on follow a fixed rule with about n parts. Such a rule can be found from the first results, and then used for a gigantic k.
tips:
  - Multiply a row by the table, not a whole table by the table, when only one start is asked. This halves the work.
  - Extra places are a strong trick. They can count, wait or remember something.
  - Take the remainder after each product. Test your product with the two largest remainders.
twists:
  - change: The trip must have exactly k rides.
    then: Leave out the waiting place, and use k steps.
  - change: The cheapest trip with exactly k rides is asked.
    then: Use the same doubling, but take the smallest sum in place of adding products.
  - change: Some bus lines take two hours, and all trips of at most k hours count.
    then: Split each such line into two steps with a new place in the middle.
practice:
  name: Graph Paths I
  url: https://cses.fi/problemset/task/1723
bug:
  hints:
    - In the samples, no trip uses all k rides.
    - There are two towns with a line in each direction. How many trips from 1 to 2 have at most 3 rides?
  broken: 'let steps = k'
  fixed: 'let steps = k + 1'
  why: The way into the waiting place is a step of its own. With only k steps, the trips with exactly k rides do not get there in time.
---
A country has `n` towns and `m` bus lines. Each line goes from one town to another one, and only in this direction. There can be several lines between the same two towns.

A trip starts in town `1` and ends in town `n`. Between them, you take one bus after another. You can visit every town as often as you like, even town `1` and town `n`, and you can use every line again and again. Two trips are different if their rows of bus lines are different.

Your ticket is valid for at most `k` rides. How many different trips are there? The number can be gigantic, so print its remainder after division by `1,000,000,007`.

## Input

The first line has `n`, `m` and `k`. Each of the next `m` lines has two numbers `a` and `b`, a bus line from town `a` to town `b`.

## Output

Print the number of trips, as a remainder after division by `1,000,000,007`.

## Limits

- `2 ≤ n ≤ 60`
- `0 ≤ m ≤ 5,000`
- `1 ≤ k ≤ 1,000,000,000,000,000`
- no line goes from a town to itself
