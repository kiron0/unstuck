---
title: Two tickets from one roll
level: easy
topic: bits
added: 2027-01-02T21:14:00+06:00
summary: Take two tickets with numbers from l to r. How large can the XOR of their numbers be?
time: 1
memory: 256
samples: 2
notes:
  - From 8 to 15, the tickets 8 and 15 give 7. With only ticket 5, you must take the same one twice, and this gives 0. From 1 to 3, the tickets 1 and 2 give 3.
  - The tickets 524287 and 524288 give 1048575. In binary, this number has 20 ones and nothing else.
hints:
  - Write l and r in binary, one below the other, with the same number of digits. What do all numbers between them have in common?
  - The shared digits at the beginning always cancel out. What is the first digit where l and r are different, and what does this tell you about the numbers between them?
  - There is a number between l and r that has a 1 at this digit and only zeros behind it. Which number comes directly before it?
quiz:
  options: [tries, number-theory, binary-search]
  tell: >-
    The score is made from single binary digits, and only the first digit where the two ends differ is important.
thinking:
  limits: >-
    The numbers go up to 1,000,000,000,000, so you cannot even look at each ticket once. There are up to 100,000 rolls, so each one should take only a few steps.
  slow: >-
    Try all pairs of tickets from l to r and keep the largest result.
  pattern: >-
    Numbers that stand between two others also share the digits that both ends have in common at the beginning.
  build: >-
    Cut off binary digits from the right of both l and r until the rest is the same. The number of digits that you cut off is k. If k is 0, l and r are equal, and the answer is 0. Otherwise the answer is the number with k ones, which is 2 to the power of k, minus 1. In code, you can double a block size, starting with 1, until l and r are in the same block.
  corners: >-
    If l and r are equal, there is only one ticket, and the answer is 0. The number of tickets does not decide the answer. The tickets 7 and 8 are neighbours, but they give 15. The numbers need more than 32 binary digits, so be careful with the bit signs of your language.
complexity:
  time: O(log(r))
  space: O(1)
  why: Each step doubles the block size, and after about 40 steps the block is larger than every number.
method:
  name: The first digit that differs
  spot:
    - All whole numbers from l to r are allowed
    - XOR, AND or OR of some of them
    - Huge numbers, but few binary digits
  steps:
    - Compare both ends from the highest digit.
    - Stop at the first difference.
    - Fill everything from there with ones.
  why: >-
    All numbers from l to r share the digits before the first difference, because l and r share them. So in the XOR of any two tickets, these digits are 0. This means that the result has at most k digits, and it can never be larger than k ones. Now look at the first digit that differs. There, l has a 0 and r has a 1. Take the shared beginning, then a 1, and then only zeros. This number is larger than l and not larger than r. The number directly before it has the same beginning, then a 0, and then only ones. It is at least as large as l. So both tickets are on the roll, and they differ in each of the last k digits. Their XOR has k ones, so the limit is really reached.
ways:
  - name: All pairs
    time: O((r - l)²)
    note: Good for finding the pattern with small numbers.
  - name: Tree of binary digits
    time: O((r - l) × log(r))
    note: The usual way for any list of numbers, but a roll is far too long for it.
  - name: First digit that differs
    time: O(log(r))
    note: Works because no number between l and r is missing.
tips:
  - If all numbers of a range are allowed, look at the two ends in binary.
  - Print small examples in binary. Patterns are much easier to see there.
  - In many languages, the bit signs work with only 32 digits. Dividing by 2 always works.
twists:
  - change: You want the largest AND of two different tickets.
    then: Look only at the three highest tickets. If r is odd, r and r - 1 give r - 1. Otherwise, r - 1 and r - 2 give r - 2.
  - change: Some numbers are missing on the roll.
    then: Now the two special tickets may not exist. Put all numbers into a tree of binary digits.
  - change: You want the XOR of all tickets from l to r.
    then: The XOR of 0 to n repeats in groups of four, so you need only two of these values.
practice:
  name: Little Girl and Maximum XOR
  url: https://codeforces.com/problemset/problem/276/D
bug:
  hints:
    - In the samples, the answer has as many binary digits as the distance from l to r.
    - Take the tickets 7 and 8. Write both in binary. Which result do they give?
  broken: 'while (size <= high - low) size *= 2'
  fixed: 'while (Math.floor(low / size) !== Math.floor(high / size)) size *= 2'
  why: The broken line looks only at how many tickets there are. But two neighbours can differ in many digits, if a large block ends between them.
---
At a fair, there are `q` rolls of tickets. On each roll, the tickets have all whole numbers from `l` to `r`.

You take two tickets from one roll, look at both numbers and put the first one back before you take the second one. So you can also get the same ticket twice. Your score is the XOR of both numbers. This means that you write them in binary, and the score has a 1 at each digit where they are different, and a 0 at each digit where they are equal.

What is the largest possible score for each roll?

## Input

The first line has `q`. Then `q` lines follow with `l` and `r`.

## Output

Print one line for each roll with the largest score.

## Limits

- `1 ≤ q ≤ 100,000`
- `1 ≤ l ≤ r ≤ 1,000,000,000,000`
