---
title: A forest with a long memory
level: hard
topic: fast-powers
added: 2026-12-31T09:20:00+06:00
summary: Each year's mushrooms depend on the last k years. How many are there in a year that is unbelievably far away?
time: 2
memory: 256
samples: 2
notes:
  - The years have 1, 1, 2, 3, 5, 8, 13, 21, 34 and 55 mushrooms.
  - The number triples each year, beginning with 5.
hints:
  - For small n, you can compute year after year. For large n, could you use a table of numbers (a matrix) and its powers? How many steps is this for k = 200?
  - A matrix has k × k entries, and multiplying two of them takes k × k × k steps. This is too much. But every year is some mix of the first k years. How do you get the mix for year 2 × m from the mix for year m?
  - Write a mix as a polynomial. The year number stands for a power of x, and the rule says how to replace x to the power of k by smaller powers. So multiply the polynomial by itself, and then remove all powers from k on with the rule.
quiz:
  options: [dynamic-programming, number-theory, prefix-sums]
  tell: >-
    The same linear rule is used a gigantic number of times. Doubling the number of steps in each round brings you there in about 60 rounds.
thinking:
  limits: >-
    The year can be up to 1,000,000,000,000,000,000, so going year by year is impossible. A matrix with 200 × 200 entries needs 8,000,000 steps for one multiplication, and about 100 of them are needed. Two loops with 200 × 200 steps in each round are much better.
  slow: >-
    Keep the last k years and compute the next one, again and again. This works for years up to about 100,000.
  pattern: >-
    The rule says that x to the power of k can be written with smaller powers. So every power of x becomes a polynomial with only k terms. These terms say how much of each of the first years is in the year that you want.
  build: >-
    Start with the polynomial 1, which stands for the first year. Go through the binary digits of n - 1 from the highest one. For each digit, multiply the polynomial by itself, which doubles the number of steps. Then reduce it. Take the highest power, replace it with the rule, and go down until only powers below k are left. If the digit is 1, multiply by x once more and reduce again. At the end, add up the terms times the first k years.
  corners: >-
    When you reduce, begin with the highest power, because each replacement can add to other powers that are still too high. For k = 1, there is only one term. If n is at most k, the result is just one of the given years. The products are at most about 1,000,000,000,000 each, so 200 of them can be added before you take the remainder.
complexity:
  time: O(k² log n)
  space: O(k)
  why: There are about 60 rounds. Each one multiplies two polynomials with k terms and reduces the result, which takes about 2 × k × k steps.
method:
  name: Powers of x modulo the rule (Kitamasa)
  spot:
    - Each value is a fixed mix of the last k values
    - The index is gigantic
    - A matrix would be too large
  steps:
    - Write the rule as a replacement for x to the power of k.
    - Square the polynomial for each binary digit.
    - Reduce it from the highest power down.
    - Mix the first k values with the terms.
  why: >-
    Let the power m of x stand for the year m + 1. A polynomial then stands for a mix of years. Take the rule for some year, and write everything with powers. You get x to the power of k minus the rule, times some power of x, and this stands for 0. So you can add or remove multiples of it without changing the value of the mix. That is exactly what reducing does. Multiplying the power a by the power b gives the power a + b, so squaring goes from step m to step 2 × m. After all digits, you have the power n - 1, written with only the first k years, and their values are known.
ways:
  - name: Year by year
    time: O(n × k)
    note: Always right. Good for testing with small n.
  - name: Powers of a matrix
    time: O(k³ log n)
    note: Easy to understand, and fine for k up to about 50.
  - name: Powers of x with a rule
    time: O(k² log n)
    note: The same doubling, but with one row in place of a whole matrix.
tips:
  - A matrix for such a rule is full of zeros and repeats itself. When a matrix has so much structure, look for a smaller description.
  - Going through the digits from the highest one needs only squaring and multiplying by x. Multiplying by x takes only k steps.
  - If you do not know the rule, but have the first 2 × k values, there is a method that finds it (Berlekamp-Massey).
twists:
  - change: There is also a fixed number that is added each year.
    then: Add one more value to the memory that is always 1, or take differences of neighbouring years.
  - change: You want the sum of all years up to n.
    then: The running totals follow a rule with k + 1 terms. Multiply the old one by x - 1.
  - change: k can be 100,000.
    then: Multiply and reduce with the Fourier transform, so that each round takes about k log k steps.
practice:
  name: Fibonacci (Typical DP Contest)
  url: https://atcoder.jp/contests/tdpc/tasks/tdpc_fibonacci
bug:
  hints:
    - In the samples, k is at most 2, so there is never more than one power to remove.
    - Suppose that k is 3. The square has the powers 3 and 4. What happens to the power 3 when you replace the power 4?
  broken: 'for (let high = k; high <= 2 * k - 2; high++) {'
  fixed: 'for (let high = 2 * k - 2; high >= k; high--) {'
  why: Replacing a high power adds something to the powers below it, and some of these are still too high. The broken line has already removed them, so what is added later gets lost.
---
In an old forest, someone counts the mushrooms every year. The forest has a long memory. The number of mushrooms in a year depends on the last `k` years in a fixed way.

It is `c1` times the number of the last year, plus `c2` times the number of the year before that, and so on, up to `ck` times the number from `k` years ago.

The numbers for the first `k` years are known. How many mushrooms are there in year `n`? The first year has the number 1.

## Input

The first line has `k` and `n`. The second line has the `k` numbers `c1` to `ck`. The third line has the mushrooms of the first `k` years, beginning with year 1.

## Output

Print the number of mushrooms in year `n`. It can be huge, so print the remainder after dividing by `1,000,003`.

## Limits

- `1 ≤ k ≤ 200`
- `1 ≤ n ≤ 1,000,000,000,000,000,000`
- all other numbers are from `0` to `1,000,000`
