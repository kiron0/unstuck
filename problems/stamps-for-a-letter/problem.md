---
title: Stamps for a letter
level: easy
topic: dynamic-programming
added: 2026-12-30T08:20:00+06:00
summary: You have as many stamps of each kind as you like. In how many ways can you pay exactly for a letter?
time: 1
memory: 256
samples: 2
notes:
  - You can use one stamp of 5, or one of 2 and one of 3.
  - A stamp of 4 is too much, and with stamps of 2 you cannot pay for 3.
hints:
  - The order of the stamps does not matter. How can you make sure that you do not count 2 + 3 and 3 + 2 as two ways?
  - Allow the kinds one after another. If you know the number of ways for all prices with the first kinds, what changes when a new kind comes in?
  - With the new kind, a way for a price either has none of these stamps, or it has at least one. In the second case, take one of them away. What is left is a way for a smaller price, and it may use the new kind again.
quiz:
  options: [graphs, two-pointers, geometry]
  tell: >-
    You count the ways to build a sum, and the ways for a large sum are made of the ways for smaller ones.
thinking:
  limits: >-
    There are up to 50 kinds of stamps, and a letter costs up to 100,000. The number of ways has hundreds of digits, so nothing can be listed.
  slow: >-
    For each kind, try all possible numbers of stamps, and go on with the next kind and the rest of the price.
  pattern: >-
    For the kinds that are still to come, only the rest of the price matters. So count the ways for each price once and use them again and again.
  build: >-
    Let ways[p] be the number of ways to pay the price p with the kinds so far. Start with ways[0] = 1, and 0 for all others. For each kind with the value v, go through the prices from v upwards, and add ways[p - v] to ways[p]. After the last kind, ways for the price of the letter is the answer.
  corners: >-
    The kinds must be in the outer loop. If the prices are outside, you count each order by itself. Go upwards through the prices, because a kind can be used many times. A stamp that costs more than the letter is never used. Take the remainder after each sum.
complexity:
  time: O(n × p)
  space: O(p)
  why: Here p is the price of the letter. For each of the n kinds, you walk through all prices once, which is at most five million steps.
method:
  name: One kind after another
  spot:
    - Count the ways to reach a sum
    - The order of the parts does not matter
    - Each part may be used many times
  steps:
    - Keep a count for each sum.
    - Set the count of the sum 0 to 1.
    - Take one kind after another.
    - Go through the sums from small to large, and add.
  why: >-
    Look at all ways to pay p with the first kinds up to v. Those without a stamp of v were counted before v came in. For those with at least one, take one stamp of v away. This gives each way to pay p - v with the same kinds exactly once, and you can always go back by adding the stamp. So the new count is the old count of p plus the new count of p - v. From small to large, ways[p - v] is already the new one. And since each way lists its kinds in one fixed order, no way is counted twice.
ways:
  - name: Try all numbers of stamps
    time: exponential
    note: Good for checking with small prices.
  - name: A table with kinds and prices
    time: O(n × p)
    note: One row for each number of kinds. Easy to understand, but it needs more memory.
  - name: One row for all kinds
    time: O(n × p)
    note: The same numbers in a single list. Three lines of code.
tips:
  - Kinds outside, sums inside counts sets. Sums outside, kinds inside counts orders. This is worth remembering.
  - Upwards through the sums means that a kind can be used again. Downwards means that it is used at most once.
  - Check with a tiny example like the price 4 and the stamps 1, 2 and 3. There are 4 ways without order.
twists:
  - change: The order of the stamps on the letter matters.
    then: Swap the two loops. For each price, add the ways of all prices that are one stamp smaller.
  - change: You have only one stamp of each kind.
    then: Go through the prices from large to small.
  - change: You want to use as few stamps as possible.
    then: Keep the smallest number for each price in place of the number of ways.
practice:
  name: Coin Combinations II
  url: https://cses.fi/problemset/task/1636
bug:
  hints:
    - In the samples, no way uses two stamps of the same kind.
    - A letter costs 6, and there are stamps of 2 and 3. Can you pay with three stamps of 2?
  broken: 'for (let sum = price; sum >= stamp; sum--) {'
  fixed: 'for (let sum = stamp; sum <= price; sum++) {'
  why: From large to small, the smaller sums do not know the new kind yet. So each kind is used at most once.
---
You want to send a letter that costs exactly `p` cents. In your drawer, there are stamps of `n` different kinds, and each kind has another value. You have more than enough of every kind.

The stamps on the letter must add up to exactly `p`. Two ways are different if they use a different number of stamps of some kind. Where you put them on the letter does not matter.

In how many ways can you choose the stamps?

## Input

The first line has `n` and `p`. The second line has the values of the `n` kinds.

## Output

Print the number of ways modulo `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 50`
- `1 ≤ p ≤ 100,000`
- all values are different and from `1` to `100,000`
