---
title: The numbers behind the dials
level: hard
topic: number-theory
added: 2027-01-01T16:16:00+06:00
summary: A machine shows weighted sums of secret numbers, with a remainder. Can you find out all the numbers?
time: 2
memory: 256
samples: 2
notes:
  - The numbers are 6 and 4. The third test gives 6 × 1,000,002 + 4 = 6,000,016, and the remainder of this is 1,000,001. The third test fits, but it is not really needed.
  - Take any number for the third dial. Then the first test gives the first number, and the second test gives the second one. So one number is free.
hints:
  - If a test used only one dial, you could find its number at once. How can you change the tests so that a dial disappears from all but one of them?
  - You may multiply a test by a number, and you may add one test to another one. Both keep all solutions. But how do you divide when only remainders count?
  - The remainder is taken by a prime number. So each weight except 0 has a partner, and the product of both has the remainder 1. Multiply by the partner instead of dividing.
quiz:
  options: [dynamic-programming, graphs, backtracking]
  tell: >-
    Each test is an equation with unknown numbers, and all of it is done with remainders by a prime. So you can calculate as in school, if you divide by multiplying with the right partner.
thinking:
  limits: >-
    There are up to 200 dials and 200 tests, and each secret number has 1,000,003 possible values. Trying values is hopeless. Removing one dial from all tests takes 200 × 200 steps, so all dials together take about 8,000,000 steps.
  slow: >-
    Try all values for the dials and check all tests. This works only for one or two dials.
  pattern: >-
    These are linear equations. Remove one unknown number after the other from all equations but one. In the end, each equation speaks about one number, or it says something without any unknown number.
  build: >-
    Go through the dials. Among the tests not used yet, look for one with a weight that is not 0 for this dial. If there is none, this dial is free. Otherwise, move this test up, and multiply it so that the weight becomes 1. Then subtract it from all other tests as often as needed, so that their weight becomes 0. At the end, look at the tests that were never used. All their weights are 0, so their result must be 0 too.
  corners: >-
    The first test can have the weight 0 for the first dial, so you have to change the order. There can be more tests than dials or fewer. A dial without a fitting test must not use up a test. Keep all values between 0 and 1,000,002.
complexity:
  time: O(n × m × min(n, m))
  space: O(n × m)
  why: For each dial with a fitting test, all n tests with their m + 1 numbers are changed once.
method:
  name: Remove one unknown after the other
  spot:
    - Weighted sums of unknown values are given
    - The same values appear in many equations
    - Only remainders by a prime count
  steps:
    - Look for an unused equation with this unknown.
    - Multiply it so that the weight is 1.
    - Subtract it from all the others.
    - Count how many equations were used.
    - Check the equations that are left.
  why: >-
    Each step can be undone. A test that was multiplied can be multiplied by the partner, and a test that was added can be subtracted again. So no solution is lost and no new one appears. At the end, each used test has a dial with the weight 1 that appears in no other test. If an unused test has only weights of 0 but another result than 0, no numbers can fit. Otherwise, you can choose the free dials as you like, and each used test then gives exactly one value for its own dial. So there is one single solution exactly when no dial is free.
ways:
  - name: Try all values
    time: O(pᵐ × n × m)
    note: Here p is 1,000,003. This works for one dial only.
  - name: Compute with fractions
    time: O(n³) with very long numbers
    note: This would answer a question without remainders. Here it gives wrong results, because tests can fit with remainders and not without.
  - name: Remove the dials with remainders
    time: O(n × m × min(n, m))
    note: All numbers stay small, and nothing is ever rounded.
tips:
  - Keep two counters, one for the dial and one for the used tests. They are not the same as soon as one dial is free.
  - The partner of a is a to the power of p - 2. Compute it with fast powers.
  - To subtract, add p minus the value. Then no number is ever below zero.
twists:
  - change: Only the remainders by 2 count, like lamps with switches.
    then: The same method works. Keep each row as bits, and adding two rows becomes one XOR.
  - change: The number of solutions is asked.
    then: With k free dials, there are 1,000,003 to the power of k solutions.
  - change: Remainders by a number that is not a prime, such as 10.
    then: Some weights have no partner. Split the number into primes, or use steps like the ones of Euclid between two tests.
practice:
  name: System of Linear Equations
  url: https://cses.fi/problemset/task/3154
bug:
  hints:
    - In the samples, all dials before the first free one have a fitting test. What changes after a free dial?
    - Take two tests and three dials, and let the first dial always have the weight 0. How many tests are used before the second dial? Where does the broken code start to look?
  broken: 'let chosen = column'
  fixed: 'let chosen = used'
  why: All tests that are not used yet must be looked at. After a free dial, the number of the dial is larger than the number of used tests, so the broken line skips a test.
---
A machine has `m` dials. Behind each dial is a secret number from `0` to `1,000,002`.

You can test the machine. In a test, you set a weight for each dial. The machine multiplies each secret number by its weight and adds up all the results. Then it divides the sum by the prime number `1,000,003` and shows only the remainder.

You have the notes of `n` tests. What do they say about the secret numbers?

## Input

The first line has `n` and `m`. Each of the next `n` lines has one test, `m` weights and then the number that the machine showed.

## Output

- If no secret numbers fit all tests, print `none`.
- If exactly one choice of numbers fits, print the `m` numbers on one line.
- If more than one choice fits, print `many` and the number of free dials. This is the largest number of dials whose numbers you can choose as you like, such that the other dials can still be set to fit all tests.

## Limits

- `1 ≤ n, m ≤ 200`
- all weights and shown numbers are from `0` to `1,000,002`
