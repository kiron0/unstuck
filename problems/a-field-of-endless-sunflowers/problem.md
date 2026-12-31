---
title: A field of endless sunflowers
level: medium
topic: strings
added: 2026-12-31T21:21:00+06:00
summary: Multiply two numbers with up to 2,000 digits, digit by digit, like on paper.
time: 2
memory: 256
samples: 2
notes:
  - 123 times 45 is 5,535. On paper, this is 123 times 5, which is 615, plus 123 times 4, which is 492, moved by one place.
  - 99 times 99 is 9,801, and here nearly every step has a carry.
hints:
  - Do a small example on paper. Where do you write the product of the last digits, and where do you write the product of the first ones?
  - The digit at place i of the first number, counted from the right, times the digit at place j of the second one belongs to place i + j. How many products can end up in the same place?
  - Do not care about carries at first. Add all products to their places, and each place then holds a larger number. After that, go through the places once from right to left. Keep the last digit, and add the rest to the next place.
quiz:
  options: [number-theory, fast-powers, prefix-sums]
  tell: >-
    The numbers are too long for any number type, so they stay text. You work on their digits, and the place of each digit tells you where a product belongs.
thinking:
  limits: >-
    Each number has up to 2,000 digits, and a normal number holds about 16. So you have to work with single digits. There are at most 4,000,000 pairs of digits, which is fine.
  slow: >-
    Add the first number to itself again and again. This is hopeless already for numbers with ten digits.
  pattern: >-
    A number is a sum of digits times powers of ten. When you multiply two such sums, each pair of digits gives one product, and the powers of ten say in which place it belongs. Everything else is only cleaning up carries.
  build: >-
    Make a list of zeros with as many places as both numbers have together. For each pair of digits, add their product to the place where it belongs. Then walk from the last place to the first one. Divide by 10, keep the remainder, and add the quotient to the place before. At the end, remove the zeros in front.
  corners: >-
    If one number is 0, all places are 0, and exactly one 0 has to stay. Otherwise the result has at most one zero in front. A place can hold up to 162,000 before the carries, which fits into any number type.
complexity:
  time: O(n × m)
  space: O(n + m)
  why: Each digit of the first number meets each digit of the second one once. The carries take one more walk.
method:
  name: Products by place, carries at the end
  spot:
    - Numbers are too long for a number type
    - You need the exact result
    - Up to some thousand digits
  steps:
    - Make a place for each digit of the result.
    - Add each product of two digits to its place.
    - Move the carries from right to left.
    - Remove zeros in front, but keep one digit.
  why: >-
    Write both numbers as sums of digits times powers of ten. The product of both sums has one part for each pair of digits, the two digits multiplied, times ten to the power of i + j. So after the first step, each place holds the sum of all parts with this power, and the whole list has the right value, although the places are too large. Moving ten from one place as one into the next place does not change the value. After the walk, each place is a digit from 0 to 9, and there is only one way to write a number like this. The number of places is enough, because a number with n digits times one with m digits has at most n + m digits.
ways:
  - name: Row by row, like at school
    time: O(n × m)
    note: Multiply by one digit, move the row, and add the rows. The same work, but with carries in each row.
  - name: Blocks of digits
    time: O(n × m / 36)
    note: Use blocks of six digits as one huge digit. The products still fit into normal numbers. This is how libraries start.
  - name: Three products in place of four
    time: O(n^1.59)
    note: Split both numbers in halves. Karatsuba found that three smaller products are enough. This helps from some hundred digits on.
  - name: Products by place
    time: O(n × m)
    note: Two short loops and one walk for the carries.
tips:
  - Do carries as late as possible. The code gets shorter, and you only have to check once that the places do not get too large.
  - The product of the digits at the places i and j from the left goes to the place i + j + 1 of the result, if this has n + m places.
  - Many languages have a type for long numbers. Use it in real programs, but write it once by hand to see what it does.
twists:
  - change: Both numbers have 100,000 digits.
    then: The list of places is the product of two polynomials. Compute it with the Fourier transform, and do the carries as before.
  - change: You want to divide a long number by a short one.
    then: Go from left to right. Keep a remainder, multiply it by 10, add the next digit, and divide.
  - change: The numbers are written with binary digits.
    then: The same code works. Only the 10 becomes a 2.
practice:
  name: Multiply Strings
  url: https://leetcode.com/problems/multiply-strings/
bug:
  hints:
    - In the samples, the result has at most one zero in front before it is cleaned.
    - There are 0 rows with 123 plants each. What does the list of places look like, and how much of it is removed?
  broken: 'return digits.join("").replace(/^0/, "")'
  fixed: 'return digits.join("").replace(/^0+(?=\d)/, "")'
  why: For most numbers, only one zero can be in front. But if one of the numbers is 0, all places are 0, and all of them except one have to go.
---
In a story, a giant plants sunflowers in a field without end. There are `a` rows, and each row has `b` sunflowers. The story says that nobody has ever been able to count them.

Both numbers are so long that they do not fit into a normal number type.

How many sunflowers are in the field? Your language may have a special type for long numbers. But try to do it without this type, with the method that you learned at school.

## Input

The first line has `a`. The second line has `b`.

## Output

Print the number of sunflowers, without zeros in front.

## Limits

- both numbers are at least `0` and have at most `2,000` digits
- neither of them has zeros in front, but the number itself can be `0`
