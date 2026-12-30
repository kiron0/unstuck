---
title: One wheel in the cellar
level: medium
topic: dynamic-programming
added: 2026-12-30T06:20:00+06:00
summary: You know the price of cheese for each day. With room for one wheel and at most k purchases, how much can you earn?
time: 2
memory: 256
samples: 2
notes:
  - Buy for 3 and sell for 8, then buy for 2 and sell for 6. This is 5 + 4 = 9.
  - The price only falls, so it is best to buy nothing.
hints:
  - On any evening, there are not many situations. Either the cellar is empty, or there is a wheel in it. What else must you know to plan the rest?
  - You must know how many wheels you have bought so far. For each such situation, keep only the most money that you can have in it.
  - A new day offers one step for each situation. With a wheel, you can sell it. With an empty cellar, you can buy one, and the number of purchases grows by one.
quiz:
  options: [graphs, hashing, geometry]
  tell: >-
    Your choices today change what you can do tomorrow, but only through a few facts. So the best result for each situation is enough.
thinking:
  limits: >-
    There are up to 100,000 days and up to 50 purchases. To choose the days for all of them directly is hopeless.
  slow: >-
    Go through all days, and try each possible action on each day.
  pattern: >-
    The past only matters in two ways, whether there is a wheel in the cellar and how many you have bought. For each of these situations, one number is enough.
  build: >-
    Let empty[j] be the most money with an empty cellar after at most j purchases, and full[j] the same with a wheel. Start with empty = 0 and full = minus infinity. For each price and each j from 1 to k, empty[j] can become full[j] + price, and full[j] can become empty[j - 1] - price. The answer is empty[k].
  corners: >-
    You can sell and buy again on the same day, which changes nothing, so the order of the two updates does not matter. If prices only fall, the answer is 0. Money can be below zero in between. If k is large, you simply never use all purchases.
complexity:
  time: O(n × k)
  space: O(k)
  why: Each day updates two numbers for each count of purchases. These are at most ten million small steps, and no older days are stored.
method:
  name: A few situations for each day
  spot:
    - Decisions follow each other day by day
    - Only a few facts about the past matter
    - There is a limit on how often you can do something
  steps:
    - List the situations at the end of a day.
    - Write down which steps lead from one to another.
    - Keep the best value for each situation.
    - Go through the days and update all values.
  why: >-
    Two plans that end the day in the same situation have exactly the same choices from now on. So the one with less money can be forgotten, because the other one can copy its future and stays ahead. That is why one number for each situation is enough. Each plan is a chain of allowed steps, and the updates try all steps on each day. So the best plan is among them, and no value belongs to a plan that is not possible.
ways:
  - name: Try all actions
    time: O(3^n)
    note: Good for checking with up to 10 days.
  - name: Best last sale
    time: O(n² × k)
    note: For each day and each number of purchases, look back for the best day to buy. Good for a few hundred days.
  - name: Two numbers for each count
    time: O(n × k)
    note: Short, and easy to change for new rules.
  - name: Join valleys and peaks
    time: O(n log n)
    note: Turn the prices into separate gains, which can be sorted. Take the k largest ones. Fast even for huge k, but hard to find.
tips:
  - Draw the situations as circles and the steps as arrows. The code is then only a list of the arrows.
  - If k is at least half the number of days, just add up all rises from one day to the next.
  - Count the purchase or the sale, but not both. Decide once and stay with it.
twists:
  - change: Each sale costs a fee.
    then: Subtract the fee when you sell. Everything else stays the same.
  - change: After a sale, you must wait a day before you buy again.
    then: Add a third situation, the day of rest. You can only buy from there.
  - change: There is room for two wheels.
    then: The number of wheels in the cellar becomes part of the situation, from 0 to 2.
practice:
  name: Best Time to Buy and Sell Stock IV
  url: https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/
bug:
  hints:
    - In the samples, you can buy as often as it is useful.
    - The price rises five times, but you may only buy twice. Does the program count your purchases?
  broken: 'full[deal] = Math.max(full[deal], empty[deal] - price)'
  fixed: 'full[deal] = Math.max(full[deal], empty[deal - 1] - price)'
  why: The broken line buys a new wheel without counting it. So the limit has no effect, and each rise of the price is used.
---
In an old newspaper that has not been printed yet, you find the price of a wheel of cheese for each of the next `n` days. That is a good chance to earn some money.

But your cellar is tiny. There is room for only one wheel. So you must sell a wheel before you buy the next one. Both can happen on the same day. The price on a day is the same for buying and for selling.

The dealer does not want to see you too often, so you can buy at most `k` wheels in all. At the end, no wheel may be left. You can borrow money at any time, so you can always pay.

How much money can you earn at most?

## Input

The first line has `n` and `k`. The second line has the prices of the `n` days.

## Output

Print the largest possible gain.

## Limits

- `1 ≤ n ≤ 100,000`
- `1 ≤ k ≤ 50`
- each price is from `1` to `1,000,000`
