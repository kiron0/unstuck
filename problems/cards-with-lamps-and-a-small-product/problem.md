---
title: Cards with lamps and a small product
level: medium
topic: fast-powers
added: 2027-01-02T06:18:00+06:00
summary: Swap lamps between cards until the product of all card values is as small as possible, but not 0.
time: 1
memory: 256
samples: 2
notes:
  - The cards have the values 1, 2 and 3. Their product is 6, and no swap makes it smaller without a card with the value 0.
  - After the best swaps, the values are 7, 6, 6, 6, 1, 1 and 1. The product is 7 × 6 × 6 × 6 = 1,512.
hints:
  - Look at two cards. If you swap the lamps at one place, the sum of both values stays the same. What should happen to the two values so that the product gets smaller?
  - Two values with a fixed sum have a small product if they are far apart. So one card should be as large as possible, and the other one as small as possible, but not 0. What is the smallest value that a card can have?
  - Pair each card with the one where all lamps are the other way round. What are the best values for such a pair? And how many pairs are there?
quiz:
  options: [greedy, bits, number-theory]
  tell: >-
    In the end, the same number is multiplied with itself a huge number of times. Squaring again and again does this in a few steps.
thinking:
  limits: >-
    With 60 lamps, there are more than 10¹⁸ cards. So you need a formula for the result, and a fast way to compute it.
  slow: >-
    For a few lamps, go through all ways to spread the lit lamps over the cards.
  pattern: >-
    Almost all cards form pairs that end up with the same two values. So the product is a power, times one more number.
  build: >-
    Let "top" be the value with all lamps lit. Pair each card with its opposite, so that both values have the sum "top". Move all lit lamps to one card, except for the lowest one. This gives the values "top" - 1 and 1. There are 2 to the power of p - 1, minus 1, such pairs. The card with all lamps lit has no partner and stays as it is. So the result is "top" times "top" - 1 to the power of the number of pairs. Compute the power by squaring, and take the remainder after each step.
  corners: >-
    With one lamp, there is only the card with the value 1. The number of pairs is huge, and it must not be replaced by its remainder. The product is the smallest one before taking the remainder, and not after it. Products of two remainders need whole numbers with about 60 bits.
complexity:
  time: O(p)
  space: O(1)
  why: The number of pairs has p - 1 binary digits, and each one needs at most two multiplications.
method:
  name: Push pairs apart, then use a power
  spot:
    - Values can be moved between items
    - The sum stays the same
    - The product should be small
  steps:
    - See what stays the same in a move.
    - Push two values as far apart as possible.
    - Count how many equal pairs there are.
    - Compute the power by squaring.
  why: >-
    If two values have a fixed sum, the product gets smaller when they move apart. So whenever one card has a lit lamp that a larger card does not have at this place, it is good to swap, as long as the smaller card does not become 0. When no such swap is left, each card with a small value has just one lit lamp, and the cheapest one is the lowest lamp with the value 1. At the lowest place, one card more is lit than dark, and the same holds for each other place. So in the end, half of the other cards have only the lowest lamp, and the other half have all lamps except for this one. One card with all lamps is left. In this state, no swap can make the product smaller. And the number of cards of each kind is fixed by how many lamps are lit at each place.
ways:
  - name: Try all arrangements
    time: far too much
    note: For up to 3 lamps. This is a good way to find the formula.
  - name: Multiply pair by pair
    time: O(2ᵖ)
    note: The right values, but one multiplication for each pair. Fine for up to about 20 lamps.
  - name: Power by squaring
    time: O(p)
    note: Fewer than 120 multiplications, even for 60 lamps.
tips:
  - With a fixed sum, a product is small if the numbers are far apart, and large if they are close.
  - Solve the smallest cases by hand and write down the final values. The pattern is often easy to see.
  - Never take the remainder of an exponent with the same number. For a prime, the exponent needs the remainder with this prime minus 1.
twists:
  - change: The product should be as large as possible.
    then: Then the two values of a pair should be as close as possible. They differ most at the highest lamp, so give one card only this lamp and the other one all lower ones.
  - change: You may swap lamps at any two places.
    then: Then the sum does not stay the same any more, and the whole argument breaks.
  - change: The product may be 0.
    then: With at least two lamps, you can make one card completely dark, so the answer is 0.
practice:
  name: Minimum Non-Zero Product of the Array Elements
  url: https://leetcode.com/problems/minimum-non-zero-product-of-the-array-elements/
bug:
  hints:
    - In the samples, there are only a few pairs.
    - Try 40 lamps. The number of pairs is much larger than 1,000,000,007 then. What happens to it in the broken line?
  broken: 'let pairs = (2n ** (p - 1n) - 1n) % mod'
  fixed: 'let pairs = 2n ** (p - 1n) - 1n'
  why: Only the base may be replaced by its remainder. If the exponent is changed like this, the result is a different power.
---
Each card in a box has `p` lamps in a row, and each lamp is on or off. The lamps count 1, 2, 4, 8 and so on. So a card shows a number, which is the sum of all lamps that are on. In the box, there is exactly one card for each number from `1` to `2ᵖ - 1`.

In one move, you choose two cards and one place. Then you swap the lamps of both cards at this place. You can do this as often as you like.

You want the product of all numbers on the cards to be as small as possible, but it must not be 0. What is this product?

## Input

The first line has `p`.

## Output

Print the remainder of the smallest product when you divide it by `1,000,000,007`. The product has to be as small as possible before you take the remainder.

## Limits

- `1 ≤ p ≤ 60`
