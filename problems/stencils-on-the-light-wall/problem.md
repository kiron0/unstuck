---
title: Stencils on the light wall
level: hard
topic: fast-powers
added: 2027-01-02T14:16:00+06:00
summary: Each new row of lamps comes from the last k rows by AND and XOR. What does row m look like?
time: 1
memory: 256
samples: 2
notes:
  - The rows are 1, 0, 1, 1, 0 and so on. Each new row is the XOR of the two rows before it, because both stencils let the only lamp through.
  - There is only one row before, and its stencil lets everything through. So all rows are 1.
hints:
  - If AND were a multiplication and XOR were an addition, this rule would look very familiar. How do you find a far member of such a row of numbers?
  - Which rules did you use for sums and products in tables? Check if they are also true for XOR and AND. For example, is a AND (b XOR c) the same as (a AND b) XOR (a AND c)?
  - In a table, you also need something like 0 and 1. Which number changes nothing with XOR? And which one changes nothing with AND?
quiz:
  options: [bits, dynamic-programming, queues]
  tell: >-
    Each new item comes from the last k items by a fixed rule, and a gigantic place is wanted. So the rule is written as a table and squared.
thinking:
  limits: >-
    The place m can be 1,000,000,000,000, so making all rows is too slow. But only the last k rows matter at any time, and k is at most 30.
  slow: >-
    Make one row after the other, and keep the last k of them.
  pattern: >-
    AND and XOR follow the same rules as multiplication and addition. So everything that works for tables of numbers works here too.
  build: >-
    Keep the last k rows in a list, the newest one first. One step makes a new list. Its first row comes from the rule, and all others move by one place. Write this as a table with k rows and k columns. The first line has the stencils. In each other line, there is one number with all lamps on, because this number keeps a row as it is. Now use the binary digits of m - k. If the last digit is 1, let the table work on the list. Then square the table, and go on with the next digit.
  corners: >-
    The number 1 does not keep a row as it is, because it only lets one lamp through. You need a number with a 1 at every place. If m is at most k, the row is already given. The newest row has the first stencil, and not the oldest one.
complexity:
  time: O(k³ × log(m))
  space: O(k²)
  why: The table is squared about 40 times, and each time takes k × k × k steps.
method:
  name: Tables with AND and XOR
  spot:
    - A rule with the last k items
    - AND and XOR instead of times and plus
    - A gigantic place is wanted
  steps:
    - Write one step as a table.
    - Use all ones where a 1 would be.
    - Square the table again and again.
    - Let it work for each binary digit that is 1.
  why: >-
    Look at a single lamp of the wall, which is a single binary place. There, the values are 0 and 1. AND is exactly the product, and XOR is the sum when you only keep if it is odd or even. So for each lamp, the rule is an ordinary rule with sums and products modulo 2, and tables can be multiplied as usual. The numbers just do this for all lamps at the same time. The product of tables does not depend on the brackets. So many steps can be joined into one table, and squaring doubles the number of steps. In each lamp, the value that changes nothing in a product is 1. For all lamps together, this is the number with all ones.
ways:
  - name: Row by row
    time: O(k × m)
    note: Good for testing with a small m.
  - name: Squared tables
    time: O(k³ × log(m))
    note: The table works directly on the list, so only squares are needed as big products.
  - name: One lamp at a time
    time: O(b × k² × log(m))
    note: For each of the b lamps, the table has only 0 and 1. Then a whole line fits into one number, and products are fast.
tips:
  - Tables can be used for any two operations that follow the rules of plus and times.
  - For each such pair, ask which value is the zero and which one is the one.
  - Operations on bits treat each place alone. Think about one place first.
twists:
  - change: The new row uses OR instead of XOR.
    then: The rules still hold, so the same tables work with OR.
  - change: The smallest sum is used instead of XOR and AND.
    then: Use the minimum as plus and the sum as times. Then the zero is infinity, and the one is 0.
  - change: In each step, a fixed pattern is also joined by XOR.
    then: Add one more item to the list that never changes, with all ones, and use the pattern as its stencil.
practice:
  name: Recurrence Formula
  url: https://atcoder.jp/contests/abc009/tasks/abc009_4
bug:
  hints:
    - In the samples, only one lamp of each row is ever used.
    - Try two rows with the numbers 2 and 4. What is left of a row if you take AND with the number 1?
  broken: 'i === 0 ? stencils[j] : j === i - 1 ? 1 : 0,'
  fixed: 'i === 0 ? stencils[j] : j === i - 1 ? allOn : 0,'
  why: With AND, the number 1 lets only the last lamp through. To keep a whole row, the number needs a 1 at every place.
---
A wall has many rows of lamps. Each row is written as a number. In binary, a 1 means that the lamp at this place is on, and a 0 means that it is off.

The first `k` rows are given. Each later row is made from the `k` rows before it. There are `k` stencils for this, which are also numbers. A stencil lets light through only at the places where it has a 1.

- Put the first stencil on the row just before the new one, the second stencil on the row before that one, and so on. This gives `k` results. Each result is the row `AND` its stencil.
- A lamp of the new row is on if it is on in an odd number of these results. This means that all results are joined with `XOR`.

What is the number of row `m`?

## Input

The first line has `k` and `m`. The second line has the first `k` rows, from row 1 to row `k`. The third line has the `k` stencils, from the first one to the last one.

## Output

Print the number of row `m`.

## Limits

- `1 ≤ k ≤ 30`
- `1 ≤ m ≤ 1,000,000,000,000`
- all rows and stencils are from `0` to `1,000,000,000`
