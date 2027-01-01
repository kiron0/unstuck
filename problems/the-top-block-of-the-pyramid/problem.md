---
title: The top block of the pyramid
level: medium
topic: bits
added: 2027-01-01T08:20:00+06:00
summary: Each block gets the XOR of the two blocks below it. Find the top block without building the pyramid.
time: 2
memory: 256
samples: 2
notes:
  - The blocks above are 5 XOR 9 = 12 and 9 XOR 6 = 15. The top block is 12 XOR 15 = 3.
  - After six more rows, only one block is left, and it has the number 2.
hints:
  - Write letters in place of numbers. What is the top block for the rows a, b, c and a, b, c, d?
  - For three blocks, b is used twice, and it cancels out. How often is each block used? These numbers are well known from another pyramid.
  - Block i is used as often as there are ways to choose i things from n - 1, if you count from 0. Only odd numbers matter. Such a number is odd exactly if every binary digit of i is also in n - 1, so if (i & (n - 1)) is i.
quiz:
  options: [prefix-sums, dynamic-programming, number-theory]
  tell: >-
    With XOR, everything that appears twice disappears. So you only need to know if a number is used an odd or an even number of times.
thinking:
  limits: >-
    With 500,000 blocks at the bottom, the whole pyramid has about 125,000,000,000 blocks. So you can look at the bottom row only once or a few times.
  slow: >-
    Compute row after row until one block is left.
  pattern: >-
    Follow one bottom block on its ways to the top. Each step goes up to the left or up to the right. The number of ways is a number from the triangle of Pascal. For XOR, only its last binary digit counts.
  build: >-
    Start with 0. Go through the bottom row with the index i from 0 to n - 1. If i has no binary digit that is missing in n - 1, combine the block with the result by XOR.
  corners: >-
    With one block, it is the top block. Count the blocks from 0 and use n - 1, not n. The numbers fit into 30 binary digits, so XOR works on normal numbers.
complexity:
  time: O(n)
  space: O(1)
  why: Each bottom block needs one test.
method:
  name: Count the ways, keep only odd or even
  spot:
    - Neighbours are combined again and again
    - The operation cancels equal items
    - Only the final result is asked
  steps:
    - Write out small cases with letters.
    - Count how often each item is used.
    - Find a fast test for odd numbers.
    - Combine the items that are left.
  why: >-
    To get from bottom block i to the top, you need n - 1 steps, and exactly i of them go to the left. So there are as many ways as there are choices of i steps from n - 1. The block appears once for each way, and with XOR, pairs cancel out. Now to the test. The row number n - 1 of the triangle of Pascal belongs to (1 + x)^(n - 1). If you look only at odd and even, (1 + x)^2 is the same as 1 + x^2, because the middle part 2x is even. So (1 + x)^(2^k) is the same as 1 + x^(2^k). Write n - 1 as a sum of different powers of 2. Then the whole product has a term x^i exactly if i is a sum of some of these powers. In other words, all binary digits of i are also in n - 1.
ways:
  - name: Row after row
    time: O(n²)
    note: Good for testing.
  - name: Jumps with powers of 2
    time: O(n × log n)
    note: After 2^k rows, a block is the XOR of the two blocks that are 2^k apart at the bottom. So you can go up in large jumps.
  - name: Test each index
    time: O(n)
    note: One line with a single comparison.
tips:
  - With letters in place of numbers, patterns are much easier to see.
  - The test "all digits of i are in m" is written as (i & m) === i. It is useful for all kinds of subsets.
  - Check a guess for at least seven or eight sizes. Many wrong rules are right for the first few.
twists:
  - change: The blocks are added, and the result is asked modulo a prime.
    then: Now the exact number of ways matters. Compute the choices with factorials and inverses.
  - change: You want the block at a given place in a given row.
    then: It is the top of a smaller pyramid. Use the same test on the part of the bottom row below it.
  - change: The numbers at the bottom change from time to time.
    then: If a block that counts changes, combine the result with its old and its new number. All others change nothing.
practice:
  name: Xor Pyramid Peak
  url: https://cses.fi/problemset/task/2419
bug:
  hints:
    - The samples have three and seven blocks. For both sizes, every second block counts.
    - Work out which blocks count in a row of five.
  broken: 'if (i % 2 === 0) top ^= blocks[i]'
  fixed: 'if ((i & (n - 1)) === i) top ^= blocks[i]'
  why: For some sizes, exactly the blocks at even places count. But the rule depends on the binary digits of n - 1, and for most sizes it gives other blocks.
---
Children build a pyramid of blocks. In the bottom row, there are `n` blocks with numbers. In the next row, each block lies on two neighbours of the row below. So this row has one block less. They go on like this until there is a single block at the top.

Each new block gets a number too. It is the XOR of the two numbers below it. For XOR, both numbers are written in binary, and a digit of the result is `1` if exactly one of the two digits is `1`.

You only see the bottom row. Which number does the block at the top have?

## Input

The first line has `n`. The second line has `n` numbers, the bottom row from left to right.

## Output

Print the number of the top block.

## Limits

- `1 ≤ n ≤ 500,000`
- each number is from `0` to `1,000,000,000`
