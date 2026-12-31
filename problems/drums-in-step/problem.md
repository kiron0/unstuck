---
title: Drums in step
level: medium
topic: dynamic-programming
added: 2026-12-31T09:20:00+06:00
summary: Two drums fit together if the beat of one divides the beat of the other. Find the largest group that fits.
time: 2
memory: 256
samples: 2
notes:
  - The drums 3, 6 and 18 fit together, and so do 4, 8 and 24. No four drums do.
  - No number divides another one, so each drum has to play alone.
hints:
  - Take a group that fits, and sort it by the beat. What do you know about two drums next to each other in this order?
  - Each one divides the next one. And the other way round, if each one divides the next one, then all pairs fit. So you look for the longest chain.
  - Compute for each beat the longest chain that ends there. It is 1 more than the best chain of one of its divisors. Go through the beats from small to large, and pass the result on to all multiples.
quiz:
  options: [number-theory, graphs, greedy]
  tell: >-
    The best group that ends with a certain value is built from the best groups that end with smaller ones. Once you see the group as a chain, this is a table over all values.
thinking:
  limits: >-
    There are up to 200,000 drums, so checking all pairs takes 20,000,000,000 steps. But the beats are at most 1,000,000. Going from each number to all its multiples takes only about 14,000,000 steps in total.
  slow: >-
    Sort the beats, and for each one, look at all smaller ones to find divisors. This is fine for about 5,000 drums.
  pattern: >-
    Dividing goes on along a chain. If a divides b and b divides c, then a divides c. So you only have to check neighbours, and the last drum of a chain says everything about what can follow.
  build: >-
    Make a table with the length 1 for each beat from 1 to 1,000,000. Go through the drums from the smallest beat to the largest. When you reach a beat, its value is final. Then go through all its multiples, and raise their value to at least this value plus 1. The answer is the largest value of a beat that really belongs to a drum.
  corners: >-
    The table also gets values for beats without a drum. Do not count them, and do not pass anything on from them. A single drum is always a group of 1. The beat 1 divides everything and has the longest list of multiples.
complexity:
  time: O(v log v)
  space: O(v)
  why: Here v is the largest beat. The number of multiples is v / 1 + v / 2 + v / 3 and so on, which is about v × log v.
method:
  name: Longest chain over multiples
  spot:
    - A relation that goes on along a chain
    - Values are limited, but there are many
    - Each value divides the next one
  steps:
    - See that a fitting group is a chain.
    - Store the best chain for each last value.
    - Go from small to large.
    - Pass each result on to all multiples.
  why: >-
    Take the longest chain that ends with a beat b. Without b, it is a chain that ends with a divisor of b, and it must be the longest one there, or you could replace it by a longer one. So the value for b is 1 plus the largest value of its divisors that have a drum. All these divisors are smaller than b, so they have passed on their values before b is reached. At this moment, the table holds exactly the largest of these offers. As every fitting group is a chain in sorted order, the largest value is the answer.
ways:
  - name: Compare all pairs
    time: O(n²)
    note: The usual table for chains. Good for testing.
  - name: List all divisors of each beat
    time: O(n × √v)
    note: For each drum, look up the values of its divisors. Slower, but it needs no upper limit for the table.
  - name: Pass on to multiples
    time: O(v log v)
    note: Two short loops, and nothing has to be divided.
tips:
  - Going from a number to its multiples is much cheaper than going from a number to its divisors.
  - If all pairs of a group must fit, ask whether it is enough to check neighbours after sorting.
  - The answer is never larger than 20 here, because each step at least doubles the beat.
twists:
  - change: You want to know which drums are in the group.
    then: Store for each beat from which divisor its value came, and walk back from the best one.
  - change: The beats can be up to 1,000,000,000, but there are only 1,000 drums.
    then: Compare all pairs. The table over all values would be too large.
  - change: Now no two drums of the group may fit together.
    then: This is the opposite question. For a set with such an order, the answer has to do with covering everything by the fewest chains.
practice:
  name: Clique in the Divisibility Graph
  url: https://codeforces.com/problemset/problem/566/F
bug:
  hints:
    - In the samples, no drum gets a good offer first and a worse one later.
    - Take the beats 2, 4, 5 and 20. Which offers does 20 get, and in which order?
  broken: 'best[multiple] = best[beat] + 1'
  fixed: 'best[multiple] = Math.max(best[multiple], best[beat] + 1)'
  why: The broken line always keeps the last offer. A larger divisor comes later, but its own chain can be shorter. So the best offer from before gets lost.
---
A drum group has `n` drums. Each drum repeats a short pattern, and its beat is the length of this pattern. All beats are different.

Two drums fit together if the beat of one of them divides the beat of the other. For example, 4 fits with 12, but not with 6.

You want to choose drums for a concert so that any two of them fit together. How many can you choose at most?

## Input

The first line has `n`. The second line has the `n` beats in any order.

## Output

Print the largest number of drums that can play together.

## Limits

- `1 ≤ n ≤ 200,000`
- each beat is from `1` to `1,000,000`
