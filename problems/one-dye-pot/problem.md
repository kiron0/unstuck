---
title: One dye pot
level: medium
topic: bitmask-dp
added: 2026-12-29T01:15:00+06:00
summary: Dye every cloth in the same pot. Find the order that needs the least cleaning in between.
time: 2
memory: 256
samples: 2
notes:
  - Dye cloth 2 first, then 1, then 3. The cleaning takes 1 and then 2 minutes.
  - Only one change is needed, and 1 before 2 is cheaper than 2 before 1.
hints:
  - Suppose cloths 1, 2 and 3 are done, and the pot now has the colour of cloth 3. Does it still matter which of the other two was first?
  - For what comes next, you only need to know which cloths are done, and which one was the last. How many such pairs are there for 16 cloths?
  - Write the set of done cloths as a number with one bit for each cloth. For each set and each last cloth, keep the smallest cleaning time. Then add one more cloth in every possible way.
quiz:
  options: [greedy, matching, graphs]
  tell: >-
    There are at most 16 cloths, and the order counts. But the past matters only as a set and a last item. A set of 16 things fits into the bits of one number.
thinking:
  limits: >-
    At most 16 cloths. That is far too many for all orders, because 16! is about 21 trillion. But 16 cloths have only 65,536 sets, and a limit this small is a strong sign.
  slow: >-
    Try every order and add up the cleaning. Many orders begin with the same cloths and stop at the same one, and you work out the rest for each of them again.
  pattern: >-
    Compare two orders of the same cloths that end with the same cloth. Everything that can follow is the same for both, so only the cheaper one is worth keeping. A long history shrinks to a set and a last cloth.
  build: >-
    Let `cost[set][last]` be the least cleaning time when exactly the cloths in `set` are done and `last` was the latest. One cloth alone costs nothing. From each state, add every cloth that is not in the set, and pay for the change. Go through the sets as rising numbers, because a set with one more cloth is always a larger number.
  corners: >-
    Any cloth can be the first, and any cloth can be the last. So start with all single cloths, and take the minimum of the full set over all last cloths. With one cloth, the answer is `0`. Cleaning from red to white may take longer than from white to red, so keep the two directions apart.
complexity:
  time: O(2^n × n²)
  space: O(2^n × n)
  why: There are 2^n sets with up to n last cloths, and each state tries up to n next cloths. For 16 cloths, this makes about four million useful steps.
method:
  name: Forget the order, keep the set
  spot:
    - At most about 20 things, and all of them must be used
    - The order changes the price
    - The next price depends only on the last thing
  steps:
    - Give each thing one bit, so that a set is a number.
    - Keep the best price for each set and each last thing.
    - Start with every single thing.
    - Go through the sets from small to large, and add one thing that is missing.
    - Take the best value of the full set.
  why: >-
    Take the best order of a set that ends with some thing. Without its last step, it must also be the best order for the smaller set and its own last thing. If not, you could replace that part and get a better order. So the best prices of the small sets are all you need for the larger ones.
ways:
  - name: All orders
    time: O(n!)
    note: Fine for about 10 cloths.
  - name: All orders, with a cut
    time: O(n!) in the worst case
    note: Stop when the price is already too high. Often fast, but never safe.
  - name: Always the cheapest next change
    time: O(n²)
    note: Wrong. A cheap start can force a very expensive end.
  - name: A table for sets and last cloths
    time: O(2^n × n²)
    note: Safe up to about 20 cloths.
tips:
  - Look at the limit first. If n is at most 20, think about sets.
  - A set with one more item is a larger number, so a plain loop visits the sets in the right order.
  - To print the order itself, start at the full set and walk back. At each step, find the last cloth that explains the price.
twists:
  - change: The pot must end with the colour it had at the start
    then: Fix the first cloth, for example cloth 1, and add the way back at the end. The first cloth of a ring can be chosen freely.
  - change: Some cloths must come before others
    then: Add a cloth only if everything it needs is already in the set.
  - change: Only `k` of the cloths have to be dyed
    then: Take the best value over all sets with exactly `k` bits.
practice:
  name: Traveling Salesman among Aerial Cities
  url: https://atcoder.jp/contests/abc180/tasks/abc180_e
bug:
  hints:
    - Look at the samples. With which cloth does the best order end?
    - The full set has one value for each last cloth. Which of them does the code return?
  broken: return cost[cost.length - 1]
  fixed: return Math.min(...cost.slice(-n))
  why: The broken line takes only the orders that end with the last cloth. In both samples this happens to be the best one, but any cloth may be the last.
---
A dyer has `n` white cloths and a single pot. Each cloth gets a different colour. Between two cloths the pot must be cleaned, and the time for this depends on the colour that was in it and on the colour that comes next.

The pot is clean at the start, and nobody cleans it after the last cloth. The dyer may choose any order. Find the shortest total time for cleaning.

## Input

The first line has `n`. Each of the next `n` lines has `n` numbers. Number `j` in line `i` is the time in minutes to clean the pot after cloth `i` when cloth `j` is next. The time from a cloth to itself is given as `0`.

## Output

Print the shortest total time for cleaning.

## Limits

- `1 ≤ n ≤ 16`
- All other times are between `1` and `1,000,000`
