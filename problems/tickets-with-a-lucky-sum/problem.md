---
title: Tickets with a lucky sum
level: medium
topic: dynamic-programming
added: 2026-12-31T20:21:00+06:00
summary: Count the ticket numbers up to a gigantic limit whose digits add up to a multiple of d.
time: 3
memory: 256
samples: 2
notes:
  - The winning tickets are 4, 8, 13 and 17.
  - Six tickets have the digit sum 5, nine have the digit sum 10, and four have the digit sum 15. This makes 19.
hints:
  - The limit can have 10,000 digits, so you cannot go through the tickets. Write them digit by digit from the left. When is a number with the same length smaller than the limit?
  - At some place, it has a smaller digit than the limit for the first time. After that, all digits are free. What do you have to know about the beginning to go on?
  - Only the remainder of its digit sum. So keep a table with the number of beginnings that are already smaller, for each remainder. In addition, there is exactly one beginning that is equal to the limit so far. At each place, both of them grow by one digit.
quiz:
  options: [number-theory, strings, fast-powers]
  tell: >-
    Numbers are built digit by digit, and only a remainder and one yes or no are carried along. This is counting with a small table for each place.
thinking:
  limits: >-
    The limit has up to 10,000 digits, and d is at most 100. A table with a remainder for each place has 1,000,000 cells, and ten digits can follow in each one. These 10,000,000 steps are fine.
  slow: >-
    Go through all tickets, and add up the digits of each one. This works up to about 1,000,000 tickets.
  pattern: >-
    Many different beginnings behave in the same way. If two of them are already smaller than the limit, and their digit sums have the same remainder, they can go on with exactly the same digits. So you only count how many there are of each kind.
  build: >-
    Start with an empty table and the equal beginning with the remainder 0. For each digit of the limit, make a new table. Each smaller beginning can be followed by any digit from 0 to 9. The equal beginning can be followed by any digit below the digit of the limit, and then it moves into the table. With the same digit, it stays equal. At the end, take the smaller ones with the remainder 0, and add 1 if the limit itself has the remainder 0.
  corners: >-
    Shorter numbers are counted too, because they just start with zeros. But this also counts the number 0, and there is no ticket 0, so subtract 1. The limit itself is a ticket. Read the limit as text, because it does not fit into any normal number.
complexity:
  time: O(digits × d × 10)
  space: O(d)
  why: For each digit of the limit, each remainder is combined with ten digits. Only the last table is kept.
method:
  name: Digit by digit, smaller or still equal
  spot:
    - Count numbers up to a very large limit
    - The rule is about the digits
    - A small note is enough to check the rule
  steps:
    - Write numbers from the first digit on.
    - Keep counts for beginnings that are smaller already.
    - Follow the single one that is still equal.
    - Correct for 0 and for the limit at the end.
  why: >-
    Write every number with as many digits as the limit, with zeros in front. A number is at most the limit exactly if it is equal to it, or if it has a smaller digit at the first place where they differ. So after each place, a beginning is smaller, equal, or too large, and too large ones can never be repaired. The table counts the smaller ones by the remainder of their digit sum, and this remainder is all that later digits need. Each beginning of the next place comes from exactly one beginning and one digit, so nothing is counted twice. At the end, the smaller ones with the remainder 0 and maybe the limit itself are all numbers from 0 to the limit that fit.
ways:
  - name: Check each ticket
    time: O(k × digits)
    note: Good for testing with small limits.
  - name: Table with a yes or no for equal
    time: O(digits × d × 10)
    note: Keep two rows, one for smaller and one for equal. It is the same method, and some people find it easier to write.
  - name: Moving window over the remainders
    time: O(digits × d)
    note: The new count for a remainder is the sum of ten neighbours in the old table. With running totals, the factor 10 is gone.
  - name: One table and one equal beginning
    time: O(digits × d × 10)
    note: Short, and the equal part is a single number.
tips:
  - For a range from a to b, count up to b and subtract the count up to a - 1.
  - Always ask if 0 should be counted. In digit tasks, it nearly always gets in through the zeros in front.
  - Take the remainder of the counts at each place. Otherwise they grow by a factor of ten each time.
twists:
  - change: The number itself has to be a multiple of d, and not its digit sum.
    then: Carry the remainder of the number. A new digit changes it to 10 times the old one plus the digit. But for this rule, a simple division is enough.
  - change: The digit sum has to be exactly s.
    then: Carry the sum itself, up to s, in place of the remainder.
  - change: You want the k-th lucky ticket.
    then: Count from the right how many ways there are to finish each remainder with a given number of digits. Then choose the digits from the left, and skip whole groups.
practice:
  name: Digit Sum
  url: https://atcoder.jp/contests/dp/tasks/dp_s
bug:
  hints:
    - In the samples, the last ticket does not win.
    - There are 9 tickets, and the digit sum has to be a multiple of 3. Which tickets win, and which one is missing?
  broken: 'return String((smaller[0] - 1 + mod) % mod)'
  fixed: 'return String((smaller[0] + (equal === 0 ? 1 : 0) - 1 + mod) % mod)'
  why: The table holds only numbers that are smaller than the limit. The limit is a ticket as well, and it has to be added if its own digit sum fits.
---
For a lottery, tickets are printed with the numbers from `1` to `k`. A ticket wins if the sum of its digits is a multiple of `d`. For example, if `d` is `4`, ticket `57` wins, because `5 + 7` is `12`.

The lottery is very popular, so `k` can be gigantic, with thousands of digits.

How many tickets win?

## Input

The first line has `k`. The second line has `d`.

## Output

Print the number of tickets that win. It can be huge, so print its remainder when you divide it by `1,000,000,007`.

## Limits

- `k` is at least `1` and has at most `10,000` digits
- `1 ≤ d ≤ 100`
