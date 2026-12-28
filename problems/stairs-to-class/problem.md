---
title: Stairs to class
level: hard
topic: fast-powers
added: 2026-12-28T15:00:00+06:00
summary: Count the ways to climb a staircase that may have a billion billion steps.
time: 2
memory: 256
samples: 2
notes:
  - The ways are 1+1+1, 1+2, 2+1 and 3.
  - Every way with jumps of 1, 2 and 3 is fine, except 3+3.
hints:
  - Forget the size of `n` for a moment. How would you count the ways for 10 steps?
  - Write the number of ways for `n` steps using a few smaller cases. Treat ways that end with a jump of 3 separately.
  - A rule that builds each value from the last five is a matrix multiplication. Applying it a billion billion times is a matrix power, and squaring gets you there in 60 rounds.
quiz:
  options: [dynamic-programming, binary-search, prefix-sums]
  tell: >-
    The rule is simple, but `n` goes up to a billion billion. Repeating the same linear rule that often calls for fast powers of a matrix.
thinking:
  limits: >-
    `n` can be `10^18`. Even one simple step per stair would take decades. So the solution needs about `log n` steps, which means doubling something.
  slow: >-
    Count upwards from the first stair, as you would for small `n`. It gives a clean rule and the right answers for testing. Keep the rule and replace the loop.
  pattern: >-
    Let `T(n)` be the number of ways. A last jump of 1 or 2 leaves `T(n - 1)` and `T(n - 2)`. Before a last jump of 3 there must be a jump of 1 or 2, which leaves `T(n - 4)` and `T(n - 5)`. So each value is a fixed sum of the last five.
  build: >-
    Put five neighbouring values into a vector. One 5 × 5 matrix moves it forward by one stair, so its power moves it forward by many. Square the matrix again and again, and multiply in the squares that match the bits of the exponent.
  corners: >-
    The rule starts at `n = 5`. For smaller stairs, use the values 1, 1, 2, 4, 7. In C++, take the remainder after every product. In TypeScript, `n` does not fit into a normal number, so read it as a `BigInt`.
complexity:
  time: O(5³ log n)
  space: O(5²)
  why: About 60 squarings, each with 125 multiplications.
method:
  name: Square the step
  spot:
    - The next value is a fixed sum of the last few
    - '`n` is far too large for a loop'
    - The answer is wanted modulo a number
  steps:
    - Find the rule for small `n`, and check it by hand or with a slow program.
    - Put the last few values into a list. One step forward is a multiplication with a fixed table, a matrix.
    - 'Raise the matrix to the power you need: square it again and again, and use the squares that match the bits.'
    - Multiply with the first values, and read the answer.
  why: >-
    Doing the step `a + b` times is the same as doing it `a` times and then `b` times. For matrices this means that powers can be put together in any way. Each number is a sum of powers of two, so about 60 squares are enough for `10^18`. The remainder can be taken at any time, since sums and products respect it.
ways:
  - name: List all ways
    time: exponential
    note: Up to about 20 stairs. Use it to check the rule.
  - name: One step after another
    time: O(n)
    note: Up to about 100 million stairs.
  - name: Powers of the matrix
    time: O(k³ log n)
    note: For any `n`, with `k` values in the rule.
tips:
  - 'Test the matrix with one step: it must turn the first five values into values two to six.'
  - Check the smallest cases separately. The power is only right from the first full list on.
  - A product of two remainders needs 64 bits. In JavaScript, use `BigInt` or split the factors.
twists:
  - change: A number is added in every step
    then: Add one more row that always stays `1`.
  - change: Count walks with exactly `n` steps in a small map
    then: Raise the table of the roads to the power `n`.
  - change: Other rules about which jump may follow which
    then: Make one case for each last jump, and build the matrix from the allowed changes.
practice:
  name: Plant
  url: https://codeforces.com/problemset/problem/185/A
  rating: 1300
bug:
  hints:
    - Small inputs are all correct. Try `n = 9007199254740993`.
    - What is the largest whole number that TypeScript can store exactly?
  broken: const n = BigInt(parseInt(input))
  fixed: const n = BigInt(input)
  why: "`parseInt` returns a normal number, which is exact only up to `2^53`. The digits are lost before `BigInt` sees them. Pass the text to `BigInt` directly."
---
A student climbs `n` stairs to class every morning. Each jump goes up by 1, 2 or 3 stairs. A jump of 3 is tiring, so there are never two jumps of 3 in a row.

Count the different ways to climb exactly `n` stairs. Two ways are different when their lists of jumps are different.

## Input

One line with `n`.

## Output

Print the number of ways, modulo `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 1,000,000,000,000,000,000`
