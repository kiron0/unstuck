---
title: Cards with a square product
level: hard
topic: number-theory
added: 2026-12-31T20:24:00+06:00
summary: Choose some number cards so that their product is a square number. In how many ways can you do this?
time: 3
memory: 256
samples: 2
notes:
  - You can take 2, 3 and one of the two cards with 6, which gives 36, or both cards with 6, which gives 36 too. These are 3 ways.
  - No product of these cards is a square.
hints:
  - How can you see from the prime factors of a number if it is a square?
  - Each prime must be in the product an even number of times. So for each card, you only need to know which primes are in it an odd number of times. What happens to these notes when you multiply two cards?
  - They are joined by XOR, and you want to get 0. Collect the notes in a basis, one for each highest digit. Each card that adds nothing new to the basis doubles the number of ways, because whatever else you choose, the basis can repair it in exactly one way.
quiz:
  options: [bitmask-dp, backtracking, hashing]
  tell: >-
    A square is a rule about even and odd numbers of prime factors. This turns products into XOR of short binary notes, and then only the size of a basis matters.
thinking:
  limits: >-
    There are up to 200,000 cards, so the number of choices is gigantic. But the numbers go only up to 120, and there are just 30 primes up to 120. So each card becomes a note of 30 binary digits.
  slow: >-
    Try each choice of cards, multiply, and check if the result is a square. This works for about 15 cards.
  pattern: >-
    Only odd and even counts matter, so a card is a row of 30 zeros and ones. Multiplying cards adds these rows without a carry. The question is how many choices give the row of zeros, and this depends only on how many of the rows are really independent.
  build: >-
    List the primes up to 120. For each card, divide by each prime as often as possible, and flip the digit of this prime each time. Put the result into a basis. Take the highest digit, and if the basis has a number with this digit, flip with it and go on. Otherwise store it. At the end, the number of ways is 2 to the power of n minus the size of the basis, and minus 1, because you must take at least one card.
  corners: >-
    A card like 12 has the factor 2 twice, and this cancels out. A card with a square number, also with 1, gives 0 and can always be added. Taking no card at all has the product 1, but it is not allowed. Two cards with the same number are different cards.
complexity:
  time: O(n × 30)
  space: O(30)
  why: Each card is divided by each prime a few times, and then it is flipped with at most 30 stored numbers.
method:
  name: Odd prime factors as binary digits
  spot:
    - A product has to be a square
    - All numbers have only small prime factors
    - Count choices, with a huge number of items
  steps:
    - List the primes that can appear.
    - Note for each number which ones it has an odd number of times.
    - Put the notes into a basis with XOR.
    - Items minus basis size gives the power of 2.
  why: >-
    A number is a square exactly if each prime is in it an even number of times. In a product, the counts are added, so odd and even follow the XOR of the notes. So a choice is good if the XOR of its notes is 0. Say that the basis has r numbers. They come from r cards whose notes are independent, and the note of every other card is a mix of these r notes. Choose freely among the other n - r cards. The XOR of this choice is some mix of the r notes, and there is exactly one choice among the r cards that makes the same mix. Adding it gives 0. So each free choice belongs to exactly one good choice, and there are 2 to the power of n - r of them, together with the empty one.
ways:
  - name: Try all choices
    time: O(2^n)
    note: Good for testing with few cards.
  - name: Table over all notes
    time: O(n × 2^30)
    note: Count the choices for each possible XOR. With small numbers up to 30 and only 10 primes, this would be fine.
  - name: Count equal cards first
    time: O(120 × 2^k)
    note: Only 120 different cards exist. For primes above 60, only one number fits, so few binary digits are left. It is a nice trick, but the basis is simpler.
  - name: Basis
    time: O(n × 30)
    note: You never count a single choice, only independent notes.
tips:
  - Squares, cubes and powers are rules about the counts of prime factors. Write the numbers in this form first.
  - Once a rule is about odd and even, think of XOR and of a basis.
  - In a set of notes with a basis of size r, every reachable XOR is made by equally many choices. This is worth remembering.
twists:
  - change: The product should be a certain number times a square.
    then: Make the note of this number, and check if it is a mix of the basis. If so, there are 2 to the power of n minus r ways, and otherwise none.
  - change: The product has to be a cube.
    then: Count each prime modulo 3. The same elimination works with remainders modulo 3, but not with XOR.
  - change: The numbers go up to 1,000,000, but there are only 1,000 cards.
    then: Primes above 1,000 appear at most once in a number. Use longer rows, for example lists of digits, and eliminate in the same way.
practice:
  name: Square Subsets
  url: https://codeforces.com/problemset/problem/895/C
bug:
  hints:
    - In the samples, no card has the same prime factor twice.
    - The cards are 12 and 3. Which primes are in 12 an odd number of times?
  broken: 'parity |= 1 << i'
  fixed: 'parity ^= 1 << i'
  why: The broken line notes that a prime appears, but not if it appears an odd or an even number of times. The two factors 2 in the number 12 should cancel out.
---
You have `n` cards on the table, and each card shows a whole number. Several cards can show the same number.

You choose some of the cards, at least one, and multiply their numbers. If you take only one card, its number is the product.

You win if the product is a square number, like `1`, `4`, `9`, `16` or `25`.

In how many ways can you choose the cards so that you win? Two ways are different if some card is taken in one of them and not in the other.

## Input

The first line has `n`. The second line has the `n` numbers on the cards.

## Output

Print the number of ways to win. It can be huge, so print its remainder when you divide it by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 200,000`
- each card shows a number from `1` to `120`
