---
title: A keyboard for one finger
level: hard
topic: bitmask-dp
added: 2027-01-02T08:14:00+06:00
summary: Put the letters on one row of keys so that the finger moves as little as possible. How far does it move?
time: 2
memory: 256
samples: 2
notes:
  - With the keys in the order b, a, c, the finger moves from a to b, from b to a, from a to c and from c to a. Each of these steps has the length 1.
  - The finger moves from a to b and back again, so it makes three steps with the length 1.
hints:
  - The order of the word does not matter any more if you know how often each pair of letters stands next to each other. How do you get the total way from these numbers?
  - Put the letters on the keys from left to right. If you add up the way only at the end, you need all places. Can you add a part of it after each key?
  - Look at the gap between two keys. Every step of the finger from a letter on its left to a letter on its right passes this gap. So what does the gap cost, and what does it depend on?
quiz:
  options: [backtracking, greedy, matching]
  tell: >-
    An order of a few items is wanted, and the price of each step depends only on which items are placed already, and not on their order.
thinking:
  limits: >-
    There are up to 15 letters, and 15! orders are far too many. But there are only 32,768 sets of letters. The word can have 100,000 letters, so it should be read only once.
  slow: >-
    Try all orders of the letters, and add up the way for each one.
  pattern: >-
    The way of the finger can be counted gap by gap. The price of a gap depends only on the set of letters to its left.
  build: >-
    Count for each pair of letters how often they stand next to each other in the word. For each set of letters, compute how many steps go from a letter in the set to a letter outside. You get this from the set without one of its letters. Add the steps from this letter to all letters outside, and subtract the ones to the letters inside. Now let "way" be the smallest sum of all gaps so far for each set. To get the value for a set, try each of its letters as the last one, take the value without this letter, and add the price of the set.
  corners: >-
    Two equal letters next to each other need no step, so they must not be counted. The full set has no letter outside, so its price is 0. With only one letter, the answer is 0. Some letters may not be in the word at all, and then it does not matter where they are.
complexity:
  time: O(m + 2ᵏ × k)
  space: O(2ᵏ)
  why: The word is read once, and for each set, all k letters are looked at two times.
method:
  name: Pay for each gap
  spot:
    - Items must be put into an order
    - Distances between places are added up
    - There are at most about 20 items
  steps:
    - Count how often each pair is needed.
    - Split each distance into gaps of length 1.
    - Compute the price of a gap for each set on its left.
    - Build the order from left to right over sets.
  why: >-
    A step between two keys at the places p and q has the length of their difference. This is exactly the number of gaps between them. So the sum of all steps is the sum over all gaps of the number of steps that pass it. A step passes the gap after the first t keys if one of its letters is among these keys and the other one is not. So the price of the gap depends on the set of the first t letters, and their order does not change it. For a fixed set, the best order of its letters is the one with the smallest sum of the gaps before. So for each set, one number is enough, and every possible last letter is tried.
ways:
  - name: All orders
    time: O(k! × k²)
    note: For up to about 8 letters. Good for testing.
  - name: Sets with places
    time: O(2ᵏ × k²)
    note: When a letter gets its place, add plus or minus its place for each pair. This gives the same result with a longer step.
  - name: Sets with gaps
    time: O(2ᵏ × k)
    note: The price of each set is computed once.
tips:
  - A distance on a line is the number of gaps between both places. Count for each gap how often it is passed.
  - If the price depends only on which items are placed, a table over sets is enough.
  - Compute a value for a set from the same set without one item.
twists:
  - change: The word has to be typed with two fingers.
    then: Then the price of a gap is not enough, because you also have to choose the finger. This is hard even for a fixed keyboard.
  - change: The keys stand in a ring.
    then: Then a step can go around the other side, and splitting it into gaps does not work any more.
  - change: The keys have different distances.
    then: Multiply the price of each gap with its length. The number of letters in the set tells which gap it is.
practice:
  name: Keyboard Purchase
  url: https://codeforces.com/problemset/problem/1238/E
bug:
  hints:
    - In the samples, no letter stands next to itself.
    - Try the word "aab" with two letters. The finger makes only one step. What does the broken code do with the pair "aa"?
  broken: 'const steps = pairs[letter][other]'
  fixed: 'const steps = letter === other ? 0 : pairs[letter][other]'
  why: If the same letter comes twice in a row, the finger does not move. The broken line subtracts these pairs from the price of a set.
---
A keyboard has only one row with `k` keys. On each key, there is one of the first `k` letters of the alphabet, and each letter is there exactly once. Neighbouring keys have the distance 1.

You type a word with one finger. At the beginning, the finger is already on the first letter. For each following letter, it moves from the last key to the new one. If both keys are the same, it does not move.

You may choose the order of the letters on the keys. How far does the finger move at least to type the whole word?

## Input

The first line has `k`. The second line has the word.

## Output

Print the smallest possible total way of the finger.

## Limits

- `1 ≤ k ≤ 15`
- the word has from `1` to `100,000` letters, all from the first `k` letters of the alphabet
