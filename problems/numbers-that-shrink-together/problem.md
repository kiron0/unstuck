---
title: Numbers that shrink together
level: hard
topic: network-flow
added: 2027-01-02T17:14:00+06:00
summary: Divide a red and a blue number by the same number, again and again. How many moves are possible?
time: 2
memory: 256
samples: 2
notes:
  - For example, divide red 1 and blue 1 by 3 and then by 2. Divide red 1 and blue 2 by 2. Then divide red 2 and blue 2 by 2 and by 5. These are 5 moves.
  - The only pair has the numbers 7 and 15, and they have no common divisor above 1.
hints:
  - Is it ever good to divide by 6 in one move? What could you do in its place?
  - So only prime numbers are used. Do moves with the prime 2 change anything for moves with the prime 3?
  - For one prime, each number has a fixed supply of this prime. Each move takes one unit from a red number and one from a blue number of an allowed pair. Which picture with pipes fits to this?
quiz:
  options: [number-theory, matching, greedy]
  tell: >-
    Units go from one side to the other through allowed links, and each item has a limited supply. The largest total is asked.
thinking:
  limits: >-
    The numbers go up to 1,000,000,000, so each one has at most 29 prime factors. For all red numbers together, there are fewer than 3,000 units. So it is fine to send the units one by one.
  slow: >-
    Try each allowed move with each prime, and go on with the smaller numbers.
  pattern: >-
    Each prime is a question of its own. And each of these questions asks for the largest flow through a small network.
  build: >-
    Split each number into its primes. For each prime, build a network. A source is connected to each red number, and this pipe is as wide as the exponent of the prime in this number. In the same way, each blue number is connected to a sink. The pipe of an allowed pair has no limit. Now look for a way from the source to the sink, and send one unit. After this, the pipes on the way get smaller by 1, and the pipes backwards get larger by 1. Repeat this until there is no way. The sum over all primes is the answer.
  corners: >-
    What is left after testing small divisors is a prime too, and it can be large. Squares of primes, like 4 or 49, must be split completely. A number 1 has no primes. The same pair can be used many times.
complexity:
  time: O(n × √v + u × (n + m))
  space: O(n + m)
  why: Here v is the largest number, and u is the number of prime units. Each unit needs one search through the network.
method:
  name: One flow for each prime
  spot:
    - Two items change at the same time
    - Links only between two groups
    - Each item has a supply that runs out
  steps:
    - Break each move into the smallest moves.
    - Treat each prime alone.
    - Use the exponents as limits at both ends.
    - Add up the largest flows.
  why: >-
    A move with a number that is not prime can be replaced by two or more moves with its prime factors, for the same pair. So a best plan uses primes only. A move with the prime p lowers only the exponents of p, so moves with other primes are not touched. This is why each prime can be solved alone. For one prime, write down how often each pair is used. This is possible exactly if, for each number, the sum over its pairs is not larger than its exponent. And these are exactly the rules of a flow, in which the limits stand at the source and at the sink. So the largest number of moves is the largest flow. The pipes backwards are important, because an early unit may use a blue number that another red number needs. A backward pipe lets a later search send this unit over another pair.
ways:
  - name: Try all moves
    time: O(m to the power u)
    note: Good for testing with very small numbers.
  - name: One flow for each prime
    time: O(n × √v + u × (n + m))
    note: Small flows, so a simple search is enough.
  - name: Pairs of single units
    time: O(u × u × m)
    note: Split each number into single units and look for the largest pairing. It is the same idea, but with more points.
tips:
  - Ask first if a large step can be split into small ones without a loss.
  - If parts of a question never touch each other, solve them alone and add the results.
  - Limits on items go to the pipes at the source and at the sink.
twists:
  - change: Each pair may be used only 3 times for each prime.
    then: Give the pipe of each pair the width 3.
  - change: Each pair may be used only 3 times in total.
    then: Now the primes depend on each other, and the question becomes much harder. A flow for each prime is not enough.
  - change: A move divides only by 2.
    then: Solve only the network for the prime 2.
practice:
  name: Array and Operations
  url: https://codeforces.com/problemset/problem/498/C
bug:
  hints:
    - In the samples, no square of a prime is left at the end when a number is split.
    - Take 4 as the red number and 4 as the blue number. How many moves are possible, and how is 4 split?
  broken: 'for (let divisor = 2; divisor * divisor < rest; divisor++) {'
  fixed: 'for (let divisor = 2; divisor * divisor <= rest; divisor++) {'
  why: The broken loop stops too early if the rest is the square of a prime. So it takes 4 or 49 as a prime number, and two moves become one.
---
There are red cards and blue cards, and each card has a whole number on it. Some pairs of a red card and a blue card are friends.

In one move, you choose a pair of friends and a whole number `v` that is larger than 1. Both numbers must be divisible by `v`. Then you divide both numbers by `v` and write the results on the cards.

You can use the same pair more than once. How many moves can you make at most?

## Input

The first line has `a`, `b` and `m`. The second line has the numbers on the `a` red cards. The third line has the numbers on the `b` blue cards. Then `m` lines follow with `r` and `s`. Red card `r` and blue card `s` are friends.

## Output

Print the largest number of moves.

## Limits

- `1 ≤ a, b ≤ 100`
- `1 ≤ m ≤ 300`
- the numbers on the cards are from `1` to `1,000,000,000`
- no pair of friends is given twice
