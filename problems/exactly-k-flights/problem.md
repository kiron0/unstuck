---
title: Exactly k flights
level: hard
topic: fast-powers
added: 2026-12-29T12:17:00+06:00
summary: A traveller gets a prize for exactly k flights, and k can be a billion. What is the cheapest way to do it?
time: 2
memory: 256
samples: 2
notes:
  - The flights 1 to 2, 2 to 1, 1 to 2 and 2 to 3 cost 2 + 3 + 2 + 4 = 11. The direct flight cannot be used, because there is no way on from city 3.
  - From city 1, you are in city 2 after each odd number of flights and in city 1 after each even number.
hints:
  - Let best[city] be the lowest price to be there after a fixed number of flights. How do you get the prices after one more flight? That is easy, but it needs k rounds.
  - Suppose you know the cheapest price from each city to each other city with exactly 8 flights. How do you get the same table for 16 flights?
  - A trip with 16 flights is two trips with 8 flights that meet in some city. So double the table again and again, and combine those tables whose sizes add up to k.
quiz:
  options: [prefix-sums, stacks, greedy]
  tell: >-
    The same step is repeated up to a billion times. So you need to take many steps at once.
thinking:
  limits: >-
    There are only 80 cities, but up to 1,000,000,000 flights. A table for all pairs of cities is small, so you can spend much work on it, as long as the number of rounds is small.
  slow: >-
    Go flight by flight and keep the best price for each city. With a billion rounds over all flights, this never ends.
  pattern: >-
    Two trips of the same length make one trip of double length. That is the same idea as in fast powers. The only change is that you take the smallest sum in place of adding up products.
  build: >-
    Make a table with the cheapest single flight for each pair of cities, and Infinity where there is none. Also keep a row with the best prices from city 1, which is 0 for city 1 and Infinity for all others. Now look at k in binary. If the last digit is 1, join the row with the table. Then double the table, and cut the last digit off. Go on until nothing of k is left.
  corners: >-
    A table for one flight has no 0 for staying in the same city, because waiting is not a flight. Between two cities, there can be several flights, so keep only the cheapest one. Some lengths may be impossible, and then the answer is -1.
complexity:
  time: O(n³ log k)
  space: O(n²)
  why: Each doubling tries n places for the meeting of n² pairs, and there are about 30 doublings.
method:
  name: Double the number of steps
  spot:
    - Exactly k steps, with a huge k
    - A small number of places or states
    - Each step follows the same rules
  steps:
    - Write the rules for one step into a table.
    - Join two tables by trying each place in the middle.
    - Double the table for each binary digit of k.
    - Join the tables that belong to the digits with a 1.
  why: >-
    Cut the best trip with a + b flights after its first a flights. Both parts must be the best ones between their ends, because otherwise the whole trip could be cheaper. So the smallest sum over all places for the cut is right. In which order you join three tables does not matter, because the same trips are compared. That is why the doubling is allowed. Each number k is a sum of powers of two, so the chosen tables have exactly k flights together.
ways:
  - name: Flight by flight
    time: O(k × m)
    note: Good up to some thousand flights, and good for checking.
  - name: Double the table, and join it with a single row
    time: O(n³ log k)
    note: Joining with a row takes only n² steps, so nearly all work is in the doublings.
  - name: Find where the prices repeat
    time: hard to say before
    note: After many flights, the best trip goes round one cheap circle. The start of this part can be long, and the proof is not easy.
tips:
  - Multiply a row with the table in place of two tables. This saves half of the work.
  - Skip a place in the middle if its first part is Infinity. This makes thin networks much faster.
  - Check your program with k = 1 and k = 2, where you can count by hand.
twists:
  - change: At most k flights are allowed.
    then: Put a 0 for staying into each city. A trip can then wait for the rest of its steps.
  - change: How many different trips with exactly k flights are there?
    then: Add up products in place of taking the smallest sum, and count modulo a prime.
  - change: The most expensive flight of the trip should be as cheap as possible.
    then: Join two parts with the larger value of both, and take the smallest of these.
practice:
  name: Graph Paths II
  url: https://cses.fi/problemset/task/1724
bug:
  hints:
    - In the samples, there is at most one flight for each pair of cities.
    - Two flights go from the same city to the same other city. Which one stays in the table?
  broken: 'table[a - 1][b - 1] = c'
  fixed: 'table[a - 1][b - 1] = Math.min(table[a - 1][b - 1], c)'
  why: The broken line keeps the last flight that was read, even if an earlier one between the same cities was cheaper.
---
A traveller collects flights. After exactly `k` flights, an airline gives a prize.

The airline connects `n` cities with `m` flights. Each one goes from city `a` to city `b` for the price `c`. All flights can be taken as often as you like. The traveller starts in city `1`, and must be in city `n` after the last flight. It is fine to pass through city `n` before that.

What do the `k` flights cost at least?

## Input

The first line has `n`, `m` and `k`. Each of the next `m` lines has `a`, `b` and `c`.

## Output

Print the lowest price for exactly `k` flights from city `1` to city `n`. If this is not possible, print `-1`.

## Limits

- `2 ≤ n ≤ 80`
- `1 ≤ m ≤ 6,000`
- `1 ≤ k ≤ 1,000,000,000`
- `1 ≤ c ≤ 1,000,000`
- `a` and `b` are never the same city, but there can be several flights between two cities
