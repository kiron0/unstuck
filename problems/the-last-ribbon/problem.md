---
title: The last ribbon
level: hard
topic: number-theory
added: 2027-01-01T15:20:00+06:00
summary: Each pair of neighbouring ribbons makes a new one below. Find the colour of the very last ribbon in a huge row.
time: 2
memory: 256
samples: 2
notes:
  - From r g g come r + g = b and g + g = g. Then b + g = r, so the last ribbon is red.
  - Green and blue are different, so the new ribbon has the third colour, red.
hints:
  - Give the colours the numbers 0, 1 and 2. Can you write the rule for two ribbons as a single formula with a remainder by 3?
  - The new number is -(a + b) modulo 3. Check all cases. Now write down what four ribbons a, b, c and d give at the end. Which numbers appear in front of them?
  - They are 1, 3, 3, 1, the numbers in the triangle of Pascal. So you need the numbers "n - 1 choose i" modulo 3. Look at n - 1 and i in base 3, digit by digit.
quiz:
  options: [dynamic-programming, strings, bits]
  tell: >-
    A simple rule for neighbours is applied row by row. Then each start value is counted as often as there are ways down, and only the remainder matters.
thinking:
  limits: >-
    With 400,000 ribbons, making all the rows takes 80,000,000,000 steps. So each start ribbon should be used only once. The numbers in the triangle are gigantic, but only their remainders by 3 are needed.
  slow: >-
    Make each row from the one before, until one ribbon is left.
  pattern: >-
    The rule is an addition with a changed sign, modulo 3. In such a triangle, ribbon i gets into the last one on each way down. The number of ways is "n - 1 choose i". A theorem of Lucas finds its remainder from the digits in base 3.
  build: >-
    Turn the letters into numbers. For each i, take the digits of n - 1 and of i in base 3, pair by pair. For each pair, take "upper digit choose lower digit", and multiply these small numbers modulo 3. Add up the results times the colours. Every row changes the sign once, and there are n - 1 new rows. So if n is even, change the sign of the sum at the end.
  corners: >-
    If a digit of i is larger than the digit of n - 1 at the same place, the whole number is 0. With a single ribbon, nothing happens, and the answer is this ribbon. Take care of the sign, and make negative remainders positive.
complexity:
  time: O(n log n)
  space: O(n)
  why: Each ribbon needs one look at the digits of its place in base 3, and there are at most 12 digits.
method:
  name: Binomials by their digits (Lucas)
  spot:
    - Neighbours are joined again and again
    - Only a remainder by a small prime matters
    - The row is far too long to play it
  steps:
    - Write the rule as a formula with a remainder.
    - Find out how often each start value counts.
    - Write both numbers of the binomial in the base of the prime.
    - Multiply the small binomials of the digits.
  why: >-
    For equal colours, -(a + a) is -2a, and this is a modulo 3. For different ones, all three numbers add up to 3, so -(a + b) is the third one. So the formula is right in all cases. Forget the sign for a moment. Then each row adds neighbours, and ribbon i reaches the end on "n - 1 choose i" ways, because it goes left or right in each of n - 1 rows. The sign changes in every row, which gives a factor of -1 for each. For the remainder, look at (1 + x) to the power n - 1. Modulo 3, the third power of 1 + x is 1 + x³, because the numbers in between are multiples of 3. So the power splits into one factor for each digit of n - 1 in base 3. To get x to the power i, each digit of i must come from its own factor. So the number is the product of the small binomials of the digits.
ways:
  - name: Row by row
    time: O(n²)
    note: Good for testing with some thousand ribbons.
  - name: Jump by powers of 3
    time: O(n log n)
    note: If a row has more than 3^k ribbons, then k steps of the pattern can be joined. The ribbon 3^k rows below depends only on the two outer ones, by the same rule. So go down in big jumps.
  - name: Count the threes
    time: O(n)
    note: Build the factorials without their factors of 3, and count these factors on the side. Then each binomial follows directly.
  - name: Digits in base 3
    time: O(n log n)
    note: No preparation at all, only a table with nine entries.
tips:
  - If there are three kinds and a rule for pairs, try numbers modulo 3.
  - Write out a tiny case with letters in place of numbers. The factors in front of them show the pattern.
  - Binomials modulo a small prime are easy, even for gigantic numbers. Remember the name Lucas.
twists:
  - change: There are two colours, and the new ribbon is black if both are different.
    then: This is XOR, a sum modulo 2. Ribbon i counts exactly if all bits of i are also in n - 1.
  - change: There are five colours, and the new number is a + b modulo 5.
    then: Use the digits in base 5, and a table with 25 entries.
  - change: The colours in row k are asked, not only the last one.
    then: Jump down by powers of 3. Each jump costs one walk along the row, and there are about 12 kinds of jumps.
practice:
  name: Tricolor Pyramid
  url: https://atcoder.jp/contests/arc117/tasks/arc117_c
bug:
  hints:
    - In the samples, the sign does not change the result.
    - There are two green ribbons. What do they give, and what does the code say?
  broken: 'const last = sum % 3'
  fixed: 'const last = n % 2 === 0 ? (3 - (sum % 3)) % 3 : sum % 3'
  why: Each new row changes the sign once. With an even number of ribbons, there is an odd number of new rows, so the sign stays changed.
---
In a weaving mill, `n` ribbons hang next to each other. Each one is red, green or blue, written as `r`, `g` and `b`.

Under each pair of neighbouring ribbons, a new ribbon is woven:

- If both have the same colour, the new one has this colour too.
- If they have different colours, the new one has the third colour.

So the next row has one ribbon less. Then the same is done with the new row, and so on, until only a single ribbon is left.

Which colour does it have?

## Input

The first line has `n`. The second line has `n` letters, the colours of the ribbons from left to right.

## Output

Print the colour of the last ribbon, as one letter.

## Limits

- `1 ≤ n ≤ 400,000`
- each letter is `r`, `g` or `b`
