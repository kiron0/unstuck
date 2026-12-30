---
title: Flags on the line
level: medium
topic: dynamic-programming
added: 2026-12-30T22:30:00+06:00
summary: You take some flags off a line, and the others keep their order. How many rows that look different can be left?
time: 1
memory: 256
samples: 2
notes:
  - The rows are 1, 2, 1 1, 1 2, 2 1 and 1 2 1. The row 1 can be made in two ways, but it counts once.
  - With only one colour, just the number of flags matters. So there are three rows.
hints:
  - If all flags have different colours, how does the number of rows change with each new flag?
  - The new flag can be added at the end of every row that you have so far, and it can also hang alone. Which of these rows are not really new?
  - A row that ends with this colour was already counted when the same colour came the last time. So store for each colour how many rows end with it, and subtract the old number.
quiz:
  options: [hashing, bits, backtracking]
  tell: >-
    There are far too many rows to list, but the count for a longer line follows from the counts of the shorter one. One small number for each colour is enough.
thinking:
  limits: >-
    A line with 200,000 flags can leave a number of rows with about 60,000 digits. You can only count them, not list them, and you keep the remainder all the time.
  slow: >-
    Collect all rows in a set, and add each new flag to every row in it. This is fine for about 20 flags.
  pattern: >-
    Sort the rows by their last flag. A new red flag changes only the rows that end in red. And after it, every row so far can be continued to one that ends in red.
  build: >-
    Keep the number of all different rows and, for each colour, the number of rows that end with it. For a new flag, the rows that end with its colour are now all earlier rows plus this flag, and the flag alone. So the new number for the colour is total + 1. Add it to the total and subtract the old number for this colour.
  corners: >-
    After taking remainders, the old number for a colour can be larger than the new sum, so add the modulus before you take the remainder. The same flag colour can hang many times in a row. Taking off all flags does not count.
complexity:
  time: O(n)
  space: O(n)
  why: Each flag needs one look into the map and a few steps.
method:
  name: Count by the last item
  spot:
    - Count results that look different, not ways to make them
    - Items are left out, and the order stays
    - The same result can come from different choices
  steps:
    - Keep the total and one count for each last item.
    - Every old result plus the new item ends with it.
    - Put this in place of the old count of the item.
    - Change the total by the difference.
  why: >-
    Take all different rows that end with the colour c after the new flag of colour c. If you take away the last flag, you get a row that can be made from the flags before, or nothing. Each of these rows gives exactly one row that ends with c, and two different ones stay different. So there are exactly total + 1 of them. All rows from earlier that ended with c are among them, because their front part can still be made. So the old count for c must be replaced and not added. Rows with other endings do not change at all.
ways:
  - name: Collect all rows in a set
    time: O(n × 2ⁿ)
    note: Good for testing with short lines.
  - name: For each last flag, add up all counts
    time: O(n × colours)
    note: Enough if there are only a few colours.
  - name: Total and last count
    time: O(n)
    note: A running total replaces the sum over all colours.
tips:
  - If things are counted twice, look for one fixed way to describe each result. Here, it is the last flag.
  - After each subtraction, add the modulus once. Some languages give a negative remainder, and others do not.
  - "Test the count with lines like 1 1 1 and 1 2 1 on paper. These are the cases where the same row can be made in several ways."
twists:
  - change: Count the rows with exactly k flags.
    then: Keep the counts for each length. The new count for length j of a colour is the total for length j - 1.
  - change: You want the k-th row in the order of a dictionary.
    then: Count from the back, sorted by the first flag. Then choose one flag after another by comparing k with the counts.
  - change: The flags that are left must have hung next to each other.
    then: This is the number of different parts of a text. Use a suffix automaton for it.
practice:
  name: Distinct Subsequences II
  url: https://leetcode.com/problems/distinct-subsequences-ii/
bug:
  hints:
    - Both samples have only a few flags, so no number gets large.
    - After taking the remainder, the total can be a small number while the old count of the colour is large. What is the difference then?
  broken: 'total = (total + fresh - (ending.get(flag) ?? 0)) % mod'
  fixed: 'total = (total + fresh - (ending.get(flag) ?? 0) + mod) % mod'
  why: Both numbers are remainders, so the first one can be the smaller one. Then the difference is negative, and in this language its remainder is negative too. Adding the modulus once keeps it at 0 or above.
---
After a festival, `n` flags hang on a long line. Each flag has a colour, and the colours are written as numbers.

You take off some of the flags, perhaps none. The other flags stay where they are, so their order does not change. At least one flag must be left. Then you read the colours from left to right.

How many different rows of colours can you get? Two rows are the same if they have the same colours in the same order, no matter which flags they are made of.

## Input

The first line has `n`. The second line has the colours of the flags from left to right.

## Output

Print the number of different rows. It can be very large, so print its remainder after dividing by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 200,000`
- each colour is from `1` to `1,000,000,000`
