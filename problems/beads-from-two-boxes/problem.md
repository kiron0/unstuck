---
title: Beads from two boxes
level: easy
topic: fast-powers
added: 2027-01-01T04:23:00+06:00
summary: Take beads in turn from two boxes with a and b colours. How many strings of n beads are possible?
time: 2
memory: 256
samples: 2
notes:
  - The beads 1 and 3 have 2 colours each, and the beads 2 and 4 have 3 colours each. This gives 2 × 3 × 2 × 3 = 36.
  - The first bead has 5 colours. The second box has only one colour.
hints:
  - Start with n = 3. How many choices are there for each bead? What do you do with these numbers?
  - Multiply them. How many of the n beads come from the first box, and how many from the second one? Look at an odd n too.
  - The first box gives (n + 1) / 2 beads, rounded down, and the second box gives n / 2, rounded down. So the answer is a power of a times a power of b. The exponents are huge, so square again and again.
quiz:
  options: [dynamic-programming, number-theory, prefix-sums]
  tell: >-
    The same factor appears a gigantic number of times, and only a remainder is asked. Then you square the base and halve the exponent.
thinking:
  limits: >-
    n can be 1,000,000,000,000,000,000. A loop over the beads would run for many years. The exponent has only 60 binary digits, so about 60 rounds of squaring are enough.
  slow: >-
    Go from bead to bead, and multiply by a or by b in turn. This is fine for some million beads.
  pattern: >-
    The beads do not depend on each other. So the numbers of choices are multiplied. Because only two different factors appear, the order does not matter, and all equal factors can be put together into powers.
  build: >-
    Compute how many beads each box gives. Write a function for powers. It starts with 1. While the exponent is above 0, it multiplies the result by the base if the exponent is odd, squares the base, and halves the exponent. Take the remainder after each multiplication. Multiply the two powers.
  corners: >-
    If n is odd, the first box gives one bead more. If n is 1, the second box is not used at all, and its power is 1. In TypeScript, n and the products are too large for normal numbers, so use BigInt.
complexity:
  time: O(log n)
  space: O(1)
  why: Each round halves the exponent, and there are only two powers.
method:
  name: Count the factors, then square
  spot:
    - Independent choices in a very long row
    - The numbers of choices repeat in a pattern
    - The answer is wanted modulo a number
  steps:
    - Write down the number of choices for each place.
    - Count how often each number appears.
    - Compute each power by squaring.
    - Multiply the powers modulo the given number.
  why: >-
    Each choice for one bead can be combined with each choice for all the others. So the number of strings is the product of all the numbers of choices. The places 1, 3, 5 and so on belong to the first box. Up to n, there are n / 2 of them if n is even, and one more if n is odd, which is (n + 1) / 2 rounded down in both cases. The fast power is right because a^(2m) is (a × a)^m, and a^(2m + 1) is the same with one more factor a. Each round uses one of these two rules, so the value of the result times base^exponent never changes. When the exponent is 0, only the result is left.
ways:
  - name: Bead by bead
    time: O(n)
    note: Good for testing with a small n.
  - name: Two powers
    time: O(log n)
    note: One for each box.
  - name: One power for pairs
    time: O(log n)
    note: Two neighbours together have a × b choices. So take the power of a × b with the exponent n / 2, and multiply by a once more if n is odd.
tips:
  - Test formulas with halves for an odd and for an even number. Many mistakes hide in the rounding.
  - Take the remainder after every multiplication, not only at the end.
  - A product of two numbers below 1,000,000,007 fits into 64 bits, but not into a normal number in TypeScript.
twists:
  - change: The string is closed to a ring, and turned rings are the same.
    then: Now different strings can be the same ring. You need to count with the turns of the ring, and take an average.
  - change: Two neighbours must not have the same colour, and both boxes share some colours.
    then: The choices depend on each other. Use a small table with the last kind of bead, and take powers of this table.
  - change: There are ten boxes in turn.
    then: Count for each box how many beads it gives. This is n / 10, and one more for the first n % 10 boxes.
practice:
  name: Count Good Numbers
  url: https://leetcode.com/problems/count-good-numbers/
bug:
  hints:
    - In the samples, n is even.
    - The string has only one bead. Which box does it come from? How many choices are there?
  broken: 'const fromFirst = n / 2n'
  fixed: 'const fromFirst = (n + 1n) / 2n'
  why: If n is odd, the first box gives one bead more than the second one. The broken line rounds down and loses this bead.
---
You make a long string of beads. There are two boxes on the table. The first one has beads in `a` colours, and the second one has beads in `b` other colours. Both boxes have more than enough beads of each colour.

You take the first bead from the first box, the second bead from the second box, the third bead from the first box again, and so on in turn. The string is finished when it has `n` beads.

The string has a clasp at its beginning, so you can always tell which end is which. How many different strings are possible?

## Input

The first line has `n`, `a` and `b`.

## Output

Print the number of different strings modulo `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 1,000,000,000,000,000,000`
- `1 ≤ a, b ≤ 1,000,000,000`
