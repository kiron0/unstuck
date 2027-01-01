---
title: Chocolate for every child
level: medium
topic: dynamic-programming
added: 2027-01-01T01:21:00+06:00
summary: Choose boxes so that all their chocolates can be shared equally by m children. How many can there be?
time: 3
memory: 256
samples: 2
notes:
  - The boxes with 7 and 5 give 12 chocolates, so each child gets 4. All three boxes have 16 together, and this does not work.
  - No box and no mix of boxes has an even number, so nobody gets anything.
hints:
  - You take some boxes, and one more is offered to you. What do you need to know about the boxes that you already have?
  - Only the remainder of their sum matters when you divide by m. Among all choices with the same remainder, which one would you keep?
  - Keep the largest sum for each remainder from 0 to m - 1. For each new box, add it to each of these sums, and see if this gives a better sum for the new remainder.
quiz:
  options: [greedy, number-theory, backtracking]
  tell: >-
    A choice from a list with a rule about a remainder. There are far fewer remainders than choices, so keep one best result for each remainder.
thinking:
  limits: >-
    There are up to 2,000 boxes and up to 1,000 children. The sums can be about 2,000,000,000,000, so a table over sums is too large. A table over remainders has 1,000 places, and with 2,000 boxes this makes 2,000,000 steps.
  slow: >-
    Try all choices of boxes. This works for about 20 boxes.
  pattern: >-
    Two choices with the same remainder can be completed by exactly the same boxes. So the smaller one of them is never needed, and only one number for each remainder is left.
  build: >-
    Start with the sum 0 for the remainder 0, and mark all other remainders as impossible. For each box, make a copy of the table. For each possible remainder, add the box to its sum, compute the new remainder, and keep the larger sum there. At the end, print the sum for the remainder 0.
  corners: >-
    It is always allowed to take no box, so the answer is at least 0. Use the old table while you fill the new one, or a box could be taken twice. With one child, all boxes can be taken.
complexity:
  time: O(n × m)
  space: O(m)
  why: For each box, each remainder is looked at once.
method:
  name: Best sum for each remainder
  spot:
    - Choose some items from a list
    - The total must be a multiple of m
    - The number m is small, but the sums are huge
  steps:
    - Make a table with one place for each remainder.
    - Put 0 at remainder 0, and mark the rest as impossible.
    - For each item, try to add it to each old sum.
    - Read the result at remainder 0.
  why: >-
    After some boxes, the table has the largest possible sum for each remainder. This is true at the start, because only the empty choice exists. Now a new box comes. Each choice either leaves it out, and then it was already there before, or it takes it. In the second case, the other boxes of this choice have a certain old remainder. If they did not have the largest sum for it, you could replace them by the best ones, and the new remainder would stay the same. So it is enough to add the box to the best old sums. The table is therefore right after each box, and at the end, remainder 0 holds the answer.
ways:
  - name: All choices
    time: O(2^n)
    note: Good for testing.
  - name: Take all, give a little back
    time: O(n × log n + n × m)
    note: The boxes that you leave out must have the same remainder as the total. So look for the smallest sum with this remainder.
  - name: Table over remainders
    time: O(n × m)
    note: Two short loops.
tips:
  - If a rule is only about divisibility, store remainders and not sums.
  - Use a special value for impossible places. A 0 would look like a real sum and give wrong answers.
  - When m is very small, for example 3, you can also think it through by hand. Only one or two of the smallest boxes have to be given back.
twists:
  - change: You may take at most k boxes.
    then: Add the number of boxes to the table, so you have a best sum for each number and each remainder.
  - change: You want to know in how many ways the total can be a multiple of m.
    then: Store counts in place of the largest sums, and add them up.
  - change: The boxes must stand next to each other.
    then: Use running totals. Two totals with the same remainder form a valid stretch, so keep the smallest total for each remainder.
practice:
  name: Greatest Sum Divisible by Three
  url: https://leetcode.com/problems/greatest-sum-divisible-by-three/
bug:
  hints:
    - In the samples, no smaller sum arrives later at a remainder that is needed.
    - There are 3 children and boxes with 7, 4 and 5. After two boxes, what should be stored for the remainder 1?
  broken: 'next[rest] = best[old] + box'
  fixed: 'next[rest] = Math.max(next[rest], best[old] + box)'
  why: The new sum is not always better than the one that is already there. The broken line writes over a large sum with a smaller one.
---
For a school party, there are `n` closed boxes of chocolates. You know how many chocolates are in each box.

There are `m` children at the party, and each of them must get the same number of chocolates. Nothing may be left over from the boxes that you open, because then there would be a quarrel. You may choose which boxes you open, but an opened box must be used completely.

What is the largest number of chocolates that the children can get together?

## Input

The first line has `n` and `m`. The second line has `n` numbers, the chocolates in each box.

## Output

Print the largest number of chocolates that can be shared, or `0` if no box can be opened.

## Limits

- `1 ≤ n ≤ 2,000`
- `1 ≤ m ≤ 1,000`
- each box has from `1` to `1,000,000,000` chocolates
