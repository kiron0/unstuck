---
title: Punch cards
level: easy
topic: bits
added: 2026-12-28T21:43:00+06:00
summary: Compare every punch card with every other one, and count the places where only one of the two has a hole.
time: 2
memory: 256
samples: 2
notes:
  - In binary, the cards are 101, 001 and 010. The pairs differ in 1, 3 and 2 places.
  - Equal cards have the same holes.
hints:
  - Look at a single place on all cards. When does a pair of cards differ there?
  - A pair differs in this place if one card has a hole and the other has none. How many such pairs are there, if you know the number of holes?
  - Go through the 30 places. With `holes` cards that have a hole and `n - holes` without one, this place adds `holes × (n - holes)`.
quiz:
  options: [hashing, tries, prefix-sums]
  tell: >-
    You add something up over all pairs, and each bit counts on its own. So swap the loops. Take one bit at a time and count pairs with a single multiplication.
thinking:
  limits: >-
    200,000 cards make 20 billion pairs. But a card has only 30 places. Everything that goes through cards times places is quick.
  slow: >-
    Compare every pair and count the different bits. Every card is read 200,000 times, although all you want in the end is one total.
  pattern: >-
    The total is a sum over pairs and over places, and you may add in any order. With the places outside, the inner question becomes easy: how many pairs differ here? For that you only need to count, not to compare.
  build: >-
    For each of the 30 places, count the cards with a hole. Each of them differs from each card without one. Multiply the two numbers and add them to the total.
  corners: >-
    A place where all cards are equal adds nothing, and the product is `0` by itself. The total can be far above 4 billion, so 32 bits are not enough. Check all 30 places, even if the first card is small.
complexity:
  time: O(30 × n)
  space: O(1)
  why: One pass over all cards for each place.
practice:
  name: Xor Sum 4
  url: https://atcoder.jp/contests/abc147/tasks/abc147_d
bug:
  hints:
    - In both samples, the first card has the highest hole. Swap two cards.
    - How does the loop decide that it has seen all places?
  broken: for (let place = 0; 1 << place <= cards[0]; place++) {
  fixed: for (let place = 0; place < 30; place++) {
  why: The broken loop stops at the highest hole of the first card. Other cards can have holes further up, and these places are never counted.
---
Old computers read punch cards. Each card is a row of 30 places, and every place has a hole or none. A card is written as a number: a hole is a `1` in binary, and no hole is a `0`.

Two cards differ in a place if exactly one of them has a hole there. Compare every card with every other one, each pair once, and count all the places in which they differ.

## Input

The first line has `n`. The second line has the number of each card.

## Output

Print the total over all pairs.

## Limits

- `2 ≤ n ≤ 200,000`
- Every number is between `0` and `2^30 - 1`
