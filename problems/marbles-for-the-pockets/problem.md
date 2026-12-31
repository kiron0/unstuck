---
title: Marbles for the pockets
level: medium
topic: dynamic-programming
added: 2026-12-31T18:22:00+06:00
summary: Put all marbles into the pockets of your coat. Each pocket has its own limit. Count the ways to do it.
time: 3
memory: 256
samples: 2
notes:
  - The first pocket can hold 0 or 1 marbles. With 0, the other two hold 2 and 2, or 1 and 3. With 1, they hold 0 and 3, 1 and 2, or 2 and 1. This makes 5 ways.
  - All three pockets together hold only 6 marbles, so 7 do not fit.
hints:
  - Fill the pockets one after another. What do you have to know about the earlier pockets to go on?
  - Only the number of marbles used so far. Let ways(s) be the number of ways to put s marbles into the pockets so far. How does it change with one more pocket that holds up to a marbles?
  - The new ways(s) is the sum of the old ways from s - a to s. These are neighbours in the table. With running totals of the old table, each of these sums is one subtraction.
quiz:
  options: [fast-powers, bitmask-dp, prefix-sums]
  tell: >-
    You count ways, pocket by pocket, and only the number of used marbles matters. The sum over a range in each step is what running totals make cheap.
thinking:
  limits: >-
    There are up to 100 pockets and 100,000 marbles, so a table has 10,000,000 cells. If each cell adds up to 100,000 others, this is far too slow. If each cell needs one step, it is fine.
  slow: >-
    For each pocket and each number of marbles, try each amount for this pocket. This takes about n × k² steps.
  pattern: >-
    The table for one more pocket comes from the table before. Each new cell is the sum of a window of old cells, and the window moves by one from cell to cell. So you never have to add up a whole window again.
  build: >-
    Start with a table in which ways(0) is 1 and all others are 0. For each pocket with the limit a, make the running totals of the table. Then the new value at s is the total up to s, minus the total before s - a. If s is smaller than a, the window starts at 0. At the end, print ways(k).
  corners: >-
    A pocket can have the limit 0, and then the table does not change. There can be 0 marbles, and then there is exactly one way. The totals are remainders, so the difference can be below 0. If the pockets are too small, the answer is 0.
complexity:
  time: O(n × k)
  space: O(k)
  why: Each pocket makes the running totals and a new table, with one step for each number of marbles.
method:
  name: Count sums with limits, a window for each item
  spot:
    - An exact sum is split among a few places
    - Each place has its own largest amount
    - The places are different, the items are not
  steps:
    - Handle one place after another.
    - Count the ways for each used amount.
    - Write each new value as a sum over a range.
    - Get the range from running totals.
  why: >-
    Look at all ways to put s marbles into the first i pockets, and sort them by the number j in pocket i. For each j from 0 to the limit, the other pockets hold s - j marbles, in ways(s - j) ways. Ways with different j are different, so they are added, and no way is missed. So the new value is the sum of the old values from s - a to s. The running total up to s has all old values up to s in it, and the one before s - a has exactly those that are too early. Remainders do not change this, because adding and subtracting work with remainders too.
ways:
  - name: Try each amount
    time: O(n × k²)
    note: The same table with a loop in each cell. Good for testing.
  - name: Moving window
    time: O(n × k)
    note: Keep one sum. Add the new cell and take away the one that leaves. It needs no table of totals.
  - name: Leave out the limits and correct
    time: O(2^n × n)
    note: Without limits, there is a formula. Subtract the ways in which certain pockets are too full, and add them back for groups of two, and so on. Good for few pockets and a huge number of marbles.
  - name: Running totals
    time: O(n × k)
    note: Two short loops for each pocket.
tips:
  - Write the slow rule down first. If it adds up a range of neighbours, you can nearly always get rid of one loop.
  - In a language in which the remainder of a negative number is negative, add the modulus once after each subtraction.
  - To check such a table, choose a limit of 1 for each pocket. Then you must get the well-known numbers of choices of k out of n.
twists:
  - change: Each pocket must hold at least one marble.
    then: Put one marble into each pocket first. Then lower each limit and the number of marbles.
  - change: The marbles all have different colours.
    then: The order matters now. Divide by the factorial of each amount in the table, and multiply by the factorial of k at the end.
  - change: You want the ways for each number of marbles up to k.
    then: You have them already. The last table holds them all.
practice:
  name: Candies
  url: https://atcoder.jp/contests/dp/tasks/dp_m
bug:
  hints:
    - In the samples, no number gets large enough to need a remainder.
    - The running totals are remainders. Is a later total always at least as large as an earlier one?
  broken: 'ways[used] = (totals[used + 1] - before) % mod'
  fixed: 'ways[used] = (totals[used + 1] - before + mod) % mod'
  why: A later total can be the smaller one after taking the remainder. The difference is negative then, and so is its remainder in TypeScript.
---
You won `k` marbles, and all of them look the same. Your coat has `n` pockets, and all of these are different. Pocket `i` can hold at most `a` marbles, with its own number `a` for each pocket.

You want to take all marbles home in the pockets. Some pockets may stay empty.

In how many ways can you do this? Two ways are different if some pocket holds a different number of marbles.

## Input

The first line has `n` and `k`. The second line has `n` numbers, the limits of the pockets.

## Output

Print the number of ways. It can be huge, so print its remainder when you divide it by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 100`
- `0 ≤ k ≤ 100,000`
- each limit is from `0` to `100,000`
