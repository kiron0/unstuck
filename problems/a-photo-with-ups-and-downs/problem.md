---
title: A photo with ups and downs
level: medium
topic: dynamic-programming
added: 2026-12-31T16:22:00+06:00
summary: Line up people of different heights so that each next one is taller or shorter, as the plan says. Count the ways.
time: 3
memory: 256
samples: 2
notes:
  - With the heights 1 to 4, the orders are 1 3 2 4, 1 4 2 3, 2 3 1 4, 2 4 1 3 and 3 4 1 2.
  - The only way is to go from the tallest person to the shortest.
hints:
  - Put the people into the line from left to right. What do you have to know about the line so far to place the next one?
  - The real height of the last person is not enough, because you do not know who is left. But what if you only note the place of the last person when all people in the line so far are sorted by height?
  - Let ways(j) be the number of lines in which exactly j people are shorter than the last one. When a new person comes with j shorter ones and the letter is U, the old last one had at most j - 1 shorter ones. For a D, it had at least j. Both are sums over a range, so prepare running totals.
quiz:
  options: [bitmask-dp, backtracking, number-theory]
  tell: >-
    You count orders with a rule for neighbours. Sets of used people are too many, but only the rank of the last one among those in the line matters.
thinking:
  limits: >-
    There are up to 3,000 people, so there are far too many orders to try, and also far too many sets of people. A table with a row for each length of the line and a column for each rank has about 4,500,000 cells, which is fine if each cell takes one step.
  slow: >-
    Build all lines step by step and give up as soon as a letter is broken. This works for about 10 people.
  pattern: >-
    Heights only matter in comparisons. So any group of i people is as good as the heights 1 to i. The next person can then have any rank from the smallest to the largest among i + 1 people, and the others move up by one if needed. Their order stays the same.
  build: >-
    Start with one person, so ways has the single number 1. For each letter, make a new row that is longer by one. Prepare the running totals of the old row. For U, the new number at rank j is the total of all old ranks below j. For D, it is the total of all old ranks from j on. At the end, add up the last row.
  corners: >-
    For D, the old rank j is allowed too. The old person had exactly j shorter ones, and the new one now takes this rank and pushes the old one up. When you subtract two remainders, the result can be negative, so add the modulus before you take the remainder again.
complexity:
  time: O(n²)
  space: O(n)
  why: There are n rows with up to n numbers each, and thanks to the running totals, each number takes one step. Only the last row is kept.
method:
  name: Rank of the last one among those so far
  spot:
    - Orders are counted, with a rule for neighbours
    - Only comparisons matter, not the values
    - n² is allowed, 2 to the power of n is not
  steps:
    - Build the order from left to right.
    - Note only the rank of the last item.
    - Turn the rule into a range of old ranks.
    - Get each range from running totals.
  why: >-
    Take a line of i + 1 people that follows the plan, and look at the first i of them. If you number these i people by height again, you get a line that follows the first letters of the plan. The other way round, take a line of i people with ranks and a rank j for the new person. Move all old ranks from j on up by one, and put j at the end. This gives exactly one longer line, and the old comparisons do not change. So lines of i + 1 people and pairs of a line of i people and a new rank belong together one to one. The letter only says which old last ranks fit, and these are the ones below j for U, and from j on for D.
ways:
  - name: Try all orders
    time: O(n!)
    note: Stop at the first broken letter. Good for testing.
  - name: Sets and the last person
    time: O(2^n × n²)
    note: Works for up to about 16 people. It uses much more knowledge than needed.
  - name: Ranks without running totals
    time: O(n³)
    note: The right idea, but adding up each range again is too slow for 3,000 people.
  - name: Ranks with running totals
    time: O(n²)
    note: Each new number is a single difference.
tips:
  - If only the order of the values matters, replace the values by ranks. This makes many different situations the same.
  - Whenever a table entry is the sum of a whole range in the row before, prepare running totals.
  - In most languages, the remainder of a negative number is negative. Write (a - b + m) % m, and you never have to think about it again.
twists:
  - change: Some letters are question marks, and there everything is allowed.
    then: For a question mark, each new number is the total of the whole old row.
  - change: Exactly k neighbours go up, and it does not matter where.
    then: These are the Eulerian numbers. Use a table over the number of people and the number of ups.
  - change: The letters always alternate, up, down, up, down.
    then: The same method works. These counts are known as zigzag numbers.
practice:
  name: Permutation
  url: https://atcoder.jp/contests/dp/tasks/dp_t
bug:
  hints:
    - In the samples, all numbers in the table are small.
    - With many people, the running totals are remainders. Can a later total be smaller than an earlier one?
  broken: 'return (totals[size] - totals[rank]) % mod'
  fixed: 'return (totals[size] - totals[rank] + mod) % mod'
  why: The totals are remainders, so a later one can be smaller. Then the difference is negative, and in TypeScript its remainder is negative too.
---
A photographer wants to take a picture of `n` people, side by side in one line. All of them have different heights.

There is a plan for the picture. It has a letter for each pair of neighbours, from left to right. A `U` means that the line goes up here, so the person on the right is taller than the one on the left. A `D` means that it goes down.

How many ways are there to line up the people so that the whole plan is followed?

## Input

The first line has `n`. The second line has the plan with `n - 1` letters `U` and `D`.

## Output

Print the number of ways. It can be huge, so print its remainder when you divide it by `1,000,000,007`.

## Limits

- `2 ≤ n ≤ 3,000`
