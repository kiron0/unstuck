---
title: Zeros at the end
level: medium
topic: number-theory
added: 2026-12-30T21:30:00+06:00
summary: Multiply all numbers from 1 to n and write the result with b different digits. How many zeros are at its end?
time: 1
memory: 256
samples: 2
notes:
  - The product of 1 to 10 is 3,628,800, and it has two zeros at the end.
  - The product is 24. In the system with base 6, this is 40, so there is one zero.
hints:
  - When does a normal number end with exactly three zeros? Which question about division is the same as counting zeros?
  - In base b, the number of zeros says how often you can divide the product by b. So split b into its prime factors. Each of them must be there often enough.
  - Among the numbers 1 to n, every p-th one brings one factor p, every (p × p)-th one brings another one, and so on. Add up these counts. If b needs p more than once, divide the count by this.
quiz:
  options: [dynamic-programming, fast-powers, bits]
  tell: >-
    The product is far too large to compute, but the question only asks how often one number divides it. This depends on prime factors alone.
thinking:
  limits: >-
    The number n goes up to 1,000,000,000,000,000, so you cannot even walk through all numbers. But b is at most 1,000,000,000,000, so its prime factors can be found with at most 1,000,000 tries.
  slow: >-
    Multiply everything with exact large numbers, and divide by b as long as it works. This is fine for n up to about 1,000.
  pattern: >-
    Zeros at the end mean factors b in the product. Factors come from primes, and for each prime, they can be counted without looking at single numbers.
  build: >-
    Split b into primes by trying the divisors 2, 3, 4 and so on up to the square root. For each prime p that is in b t times, count the factors p in the product. This is n / p plus n / p² plus n / p³ and so on, always rounded down. With this count, you can build count / t copies of the part that b needs. The prime with the fewest copies decides.
  corners: >-
    After trying all divisors, a large prime can be left, and it must be counted too. The largest prime of b does not always decide. For b = 16, a factor 2 is needed four times. If n is smaller than a prime of b, there are no zeros.
complexity:
  time: O(√b)
  space: O(1)
  why: The search for primes needs at most √b tries. Counting one prime needs only about log n divisions.
method:
  name: Count prime factors in a product
  spot:
    - A huge product of neighbouring numbers
    - The question is about division or zeros at the end
    - The base can be split into primes
  steps:
    - Split the base into primes with their counts.
    - Count each prime in the product by dividing n again and again.
    - Divide by the count that the base needs.
    - Take the smallest result.
  why: >-
    A number ends with z zeros in base b exactly if it can be divided by b to the power of z. This is possible exactly if each prime p of b appears at least z × t times in the product, where t is its count in b. So z can be at most the count divided by t, for every prime. The count of p is right because a number that has the factor p three times is counted once in n / p, once in n / p² and once in n / p³. So the smallest of these values is the number of zeros.
ways:
  - name: Compute the product
    time: O(n²)
    note: With exact large numbers, for small n. Good for testing.
  - name: Count the factors in each number from 1 to n
    time: O(n log n)
    note: It avoids the large product, but still walks through all numbers.
  - name: Divide n again and again
    time: O(√b)
    note: No walk through the numbers at all.
tips:
  - "To count the multiples of p up to n, divide and round down. Many counting tasks start with this one step."
  - Divide n by p in a loop and add the results. Then you never have to compute powers of p that may become too large.
  - Test with bases like 8, 12 and 16. Solutions that look only at the largest prime fail there.
twists:
  - change: How many digits does the product have in base b?
    then: Add up the logarithms of all numbers, divide by the logarithm of b and round up. For large n, use an approximation.
  - change: Find the smallest n for which there are at least z zeros.
    then: More numbers never remove zeros, so search for n by halving.
  - change: Count the zeros of the number of ways to choose k out of n.
    then: Count each prime in n!, k! and (n - k)! and subtract.
practice:
  name: How Many Zero's and How Many Digits?
  url: https://onlinejudge.org/external/100/10061.pdf
bug:
  hints:
    - In the samples, every prime appears only once in b.
    - Try n = 4 and b = 8. The product is 24. How often can you divide it by 8?
  broken: 'zeros = Math.min(zeros, count(prime))'
  fixed: 'zeros = Math.min(zeros, Math.floor(count(prime) / times))'
  why: For b = 8, each zero needs the factor 2 three times. The broken line counts every single factor 2 as a zero. The count must be divided by how often b needs the prime.
---
A counting machine multiplies all whole numbers from 1 to `n`. It shows the result in a number system with base `b`. In base 10, there are the usual ten digits. In base 2, there are only 0 and 1, and in a large base, there is a separate sign for each digit.

The result is so long that you only see its end. How many zeros are there at the end of the number?

## Input

The first line has `n` and `b`.

## Output

Print the number of zeros at the end of the result.

## Limits

- `1 ≤ n ≤ 1,000,000,000,000,000`
- `2 ≤ b ≤ 1,000,000,000,000`
