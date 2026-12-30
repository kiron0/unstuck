---
title: Robots that understand each other
level: medium
topic: union-find
added: 2026-12-30T07:20:00+06:00
summary: Two robots can talk if their numbers share a divisor. Messages get passed on. How large is the largest group?
time: 2
memory: 256
samples: 2
notes:
  - The robots 4, 14 and 26 share the divisor 2, and 9 and 27 share 3. The robots 25 and 1 are alone.
  - No two of these numbers have a common divisor above 1.
hints:
  - Comparing all pairs of robots is too slow. If two numbers share a divisor, do they also share a prime?
  - They do. So think of each prime as a language. Which languages does the robot 60 speak?
  - It speaks 2, 3 and 5. Now join each robot with each of its languages. Then all robots that share a language are in one group, without comparing any two of them.
quiz:
  options: [heaps, binary-search, strings]
  tell: >-
    Connections are passed on from one to the next, and you only need the groups in the end. You never have to take a connection away.
thinking:
  limits: >-
    There are up to 100,000 robots, so there are five billion pairs. Each pair would also need a greatest common divisor.
  slow: >-
    Compute the greatest common divisor for each pair, connect them if it is larger than 1, and search for the groups.
  pattern: >-
    Many robots can share one prime, and then all of them are connected with each other. It is enough to connect each one with the prime.
  build: >-
    Make a table with the smallest prime divisor of each number up to a million. For a robot, take the smallest prime of its number, join the robot with this prime, and divide the number by it as often as possible. Go on with the rest until it is 1. At the end, count the robots in each group.
  corners: >-
    The number 1 has no prime, so this robot is always alone. Two robots can have the same number, and then they can talk, unless it is 1. Count only the robots in a group and not the primes.
complexity:
  time: O(V log log V + n log V)
  space: O(V + n)
  why: Here V is the largest number. The table needs most of the time. A number up to a million has at most seven different primes, so each robot causes at most seven joins.
method:
  name: Join through the shared thing
  spot:
    - Items are connected if they share a property
    - Each item has only a few properties
    - Only the groups are asked
  steps:
    - Give each property a point of its own.
    - Join each item with its properties.
    - Forget about pairs of items.
    - Count the items in each group.
  why: >-
    If two robots share a divisor above 1, this divisor has a prime, and both robots are joined with this prime. So they are in one group. The other way around, two robots that are joined with the same prime are both divisible by it, so they can really talk. A chain of joins always goes from robot to prime to robot and so on, and each step from robot to robot over a prime is a real connection. So the groups are exactly right.
ways:
  - name: Compare all pairs
    time: O(n² log V)
    note: Good for up to about 2,000 robots.
  - name: Go through the multiples
    time: O(V log V)
    note: For each prime, visit all its multiples up to V and join those that belong to robots. You do not split any number.
  - name: Join with the primes
    time: O(V log log V + n log V)
    note: With a table of smallest primes, splitting a number takes a few steps.
  - name: Search between robots and primes
    time: O(V log log V + n log V)
    note: Build a network of robots and primes, and walk through it. This also finds the shortest chain between two robots.
tips:
  - Such extra points for shared things work in many tasks, like shared hobbies, phone numbers or bus lines.
  - A table of smallest primes is worth it if you split many numbers. For a single number, divide by all numbers up to its square root.
  - Do not stop after the first prime of a number. The connection may come from the last one.
twists:
  - change: How many robots does a message need at least to get from one to another?
    then: Search in waves through the network of robots and primes, and count every second step.
  - change: Two robots can talk only if they share at least two different primes.
    then: Use a point for each pair of primes. A number has at most 21 such pairs.
  - change: Robots are switched on one after the other, and you want the largest group each time.
    then: Nothing changes. Joining works step by step, so just keep the largest size.
practice:
  name: Largest Component Size by Common Factor
  url: https://leetcode.com/problems/largest-component-size-by-common-factor/
bug:
  hints:
    - In the samples, robots that can talk share the smallest prime of their numbers.
    - Three robots have the numbers 2, 6 and 3. Do they form one group?
  broken: 'while (rest > 1 && rest % prime === 0) rest = 1'
  fixed: 'while (rest > 1 && rest % prime === 0) rest /= prime'
  why: The broken line throws the rest of the number away after its smallest prime. So the robot 6 speaks only 2 and does not understand the robot 3.
---
In a warehouse, there are `n` old robots. Each one has a number on its back, and some numbers appear more than once.

Nobody has written down how they talk to each other, but you have found it out. Two robots can talk if there is a whole number larger than `1` that divides both of their numbers. If two robots cannot talk directly, a message can still get through if other robots pass it on.

So the robots form groups. Within a group, each message reaches everybody, and nobody else can hear it. How many groups are there, and how many robots are in the largest one?

## Input

The first line has `n`. The second line has the numbers of the robots.

## Output

Print the number of groups and the number of robots in the largest group.

## Limits

- `1 ≤ n ≤ 100,000`
- each number is from `1` to `1,000,000`
