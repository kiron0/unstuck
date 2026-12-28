---
title: Coin slot
level: medium
topic: dynamic-programming
added: 2026-12-28T23:10:00+06:00
summary: A machine takes only a few coins at a time. Find the smallest price that nobody can pay exactly.
time: 2
memory: 256
samples: 2
notes:
  - You can pay 1 to 6, for example 6 with 4 + 1 + 1. For 7 you need four coins.
  - The smallest coin is a 3, so nobody can pay 1.
hints:
  - Forget the slot for a moment. For one price, what is the fewest number of coins?
  - Think of the last coin that you put in. Whatever it is, the coins before it pay a smaller price. Do you know the best way for that one?
  - Go through the prices from 1 upwards. For each price, try every coin as the last one and keep the fewest coins. Stop at the first price that needs more than `s`.
quiz:
  options: [greedy, backtracking, number-theory]
  tell: >-
    Coins can be used again and again, and you want the fewest for a price. Taking the largest coin first can be wrong. The best way for a price comes from the best ways for smaller prices.
thinking:
  limits: >-
    30 kinds of coins, up to 100 coins, and values up to 3,000. No price above 300,000 can be paid. A table over all prices, with 30 tries each, takes 9 million steps.
  slow: >-
    Write down every way to fill the slot. With 30 kinds and 100 coins, there are more ways than you can count. Most of them pay a price that you have already paid with fewer coins.
  pattern: >-
    The first idea is to take the largest coin that fits. With 1, 3 and 4, this pays 6 as 4 + 1 + 1, but 3 + 3 is shorter. So no single coin is always right. But if you knew the best answer for all smaller prices, you could simply try each coin as the last one.
  build: >-
    Let `fewest[price]` be the lowest number of coins, with `0` coins for the price `0`. For the next price, look at `fewest[price - coin] + 1` for each coin that fits, and keep the smallest. If the result is above `s`, this price is the answer, because all smaller ones were fine.
  corners: >-
    If no coin fits, the price cannot be paid at all, so start with infinity. When there is no coin of value 1, the answer is 1. The loop always ends: a price above `s` times the largest coin is never possible.
complexity:
  time: O(n × s × c)
  space: O(s × c)
  why: c is the largest coin. Each price up to s × c tries every kind of coin once.
method:
  name: Try every last piece
  spot:
    - You build a total from pieces that can be used again
    - You want the fewest pieces, or the number of ways
    - The total is small enough for a list
  steps:
    - Make a list over all totals. The total `0` needs nothing.
    - Go through the totals from small to large.
    - For each total, try every piece as the last one, and look up the rest.
    - Keep the best result. If nothing fits, the total is impossible.
  why: >-
    Take a best way for a total, and remove its last piece. The rest must be a best way for the smaller total, because a better one would improve the whole as well. The loop tries every possible last piece, and all smaller totals are finished before. So the value for each total is exact.
ways:
  - name: The largest coin first
    time: O(n)
    note: Quick, and wrong for many sets of coins.
  - name: Try all ways
    time: exponential
    note: Only for tiny prices. Use it to test.
  - name: A list over all prices
    time: O(n × s × c)
    note: Right for all coins, as long as the prices fit into a list.
tips:
  - Before you trust a greedy rule for coins, test 1, 3, 4 with the price 6.
  - Use infinity for "impossible". One more coin keeps it infinite, so you need no special case.
  - When you go from small to large, a piece can be used many times. When you go from large to small, it is used once.
twists:
  - change: Count the ways to pay a price, without looking at the order
    then: Take the coins in the outer loop and add up. With the prices outside, each order would count on its own.
  - change: There are only a few coins of each kind
    then: Handle one kind after another, and go from the highest price down.
  - change: Which coins are used?
    then: Store the last coin for each price, and walk back to `0`.
practice:
  name: Coin Change
  url: https://leetcode.com/problems/coin-change/
bug:
  hints:
    - In the samples, the largest coin that fits is always a good choice. Try the coins `1 3 4` with two places.
    - Several coins fit as the last one. Which of them does the code keep?
  broken: if (coin <= price) least = fewest[price - coin] + 1
  fixed: if (coin <= price) least = Math.min(least, fewest[price - coin] + 1)
  why: The broken line overwrites the result with every coin that fits, so the last coin in the list wins. Another coin may need fewer pieces for the rest.
---
A drinks machine has a slot that takes at most `s` coins for one drink. There are `n` kinds of coins, and you have as many of each kind as you like. The machine gives no change, so you must pay the price exactly.

The owner wants to know how high the prices can go before they cause trouble. Find the smallest whole price, starting from `1`, that nobody can pay.

## Input

The first line has `n` and `s`. The second line has the values of the `n` kinds of coins, all different.

## Output

Print the smallest price that cannot be paid with at most `s` coins.

## Limits

- `1 ≤ n ≤ 30`
- `1 ≤ s ≤ 100`
- Every coin has a value between `1` and `3,000`
