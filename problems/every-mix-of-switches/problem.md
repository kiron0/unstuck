---
title: Every mix of switches
level: medium
topic: bits
added: 2027-01-01T00:22:00+06:00
summary: Each switch flips some lamps of a number display. Add up the display over all ways to set the switches.
time: 2
memory: 256
samples: 2
notes:
  - The display shows 0, 5, 2 or 7, and the sum is 14.
  - There are eight mixes, and each lamp is on in four of them. So the sum is 4 × (1 + 4 + 8) = 52.
hints:
  - You cannot try all mixes. But can you say for a single lamp in how many mixes it is on?
  - Look at a lamp that is flipped by at least one switch. Put all mixes into pairs that differ only in this one switch. What do you know about the lamp in each pair?
  - The lamp is on in exactly half of all mixes. So each lamp that can be flipped at all adds its value 2^(n - 1) times. Collect these lamps with OR, and then double n - 1 times.
quiz:
  options: [prefix-sums, dynamic-programming, fast-powers]
  tell: >-
    XOR handles each binary digit alone. So ask for one digit in how many of all choices it is 1, and add up the digits at the end.
thinking:
  limits: >-
    There are up to 200,000 switches and so 2^200,000 mixes. This number has about 60,000 digits. The answer must come from counting, with one walk over the switches.
  slow: >-
    Go through all mixes, compute the XOR of the chosen numbers, and add it up. This works for about 20 switches.
  pattern: >-
    With XOR, the lamps do not influence each other. So the sum over all displays is the sum over all lamps of the lamp value times the number of mixes in which this lamp is on.
  build: >-
    Join all numbers with OR. The result has exactly the lamps that at least one switch can flip. Take the remainder. Then double it n - 1 times, and take the remainder each time.
  corners: >-
    A switch with the number 0 flips nothing, but it still doubles the number of mixes. The OR can be larger than 1,000,000,007, so take the remainder before the first doubling. With one switch, the answer is its number.
complexity:
  time: O(n)
  space: O(1)
  why: One OR and one doubling for each switch.
method:
  name: Pair the choices that differ in one item
  spot:
    - A sum over all choices from a list
    - XOR, so each binary digit is independent
    - The number of choices is far too large to try
  steps:
    - Look at one binary digit alone.
    - Find an item that changes this digit.
    - Pair each choice with the one that differs only in this item.
    - Count one of the two, and add up over all digits.
  why: >-
    Take a lamp that some switch can flip, and call this switch s. For every setting of the other switches, there are two mixes, one with s off and one with s on. The lamp is different in the two, so it is on in exactly one of them. There are 2^(n - 1) settings of the other switches, so the lamp is on in 2^(n - 1) mixes, no matter how many other switches flip it too. A lamp that no switch can flip is never on. So the sum is 2^(n - 1) times the value of all lamps that can be flipped, and this value is the OR of all numbers.
ways:
  - name: All mixes
    time: O(2^n × n)
    note: Good for testing.
  - name: Count for each lamp
    time: O(30 × n)
    note: Keep for each lamp how many mixes so far have it on and off, and update both with each switch. It works without the idea of pairs.
  - name: OR and doubling
    time: O(n)
    note: Two lines of real work.
tips:
  - For sums with XOR, change the order of adding. Go over the digits first, and then over the choices.
  - If an item flips the result, it splits all choices into two equal halves. This argument needs no calculation.
  - Do not use << for doubling with a remainder. In TypeScript, it only works on 32 bits.
twists:
  - change: You want the sum of the displays for all stretches of neighbouring switches.
    then: The choices are not free any more. Use running XOR values, and count the pairs of them that differ in each digit.
  - change: You want to know how many different numbers can be shown.
    then: Build an XOR basis. If it has r numbers, there are 2^r different displays.
  - change: Exactly two switches are on.
    then: For each digit, multiply the number of switches that have it by the number of switches that do not.
practice:
  name: Sum of All Subset XOR Totals
  url: https://leetcode.com/problems/sum-of-all-subset-xor-totals/
bug:
  hints:
    - In the samples, each lamp is flipped by at most one switch.
    - Two switches both have the number 1. In how many of the four mixes is the lamp on?
  broken: 'lamps ^= number'
  fixed: 'lamps |= number'
  why: You need all lamps that can be flipped by at least one switch. The broken line loses a lamp if an even number of switches can flip it.
---
In a museum stands an old machine with a row of lamps. The lamps are worth 1, 2, 4, 8 and so on, and the display shows the sum of all lamps that are on. At the start, all lamps are off, so it shows 0.

The machine has `n` switches. Each switch has a number, and it is connected to exactly those lamps that add up to this number. If you turn the switch on, each of these lamps changes. A lamp that was off goes on, and a lamp that was on goes off.

You try every possible mix of switches, from none to all of them, and write down what the display shows each time. What is the sum of all these numbers?

## Input

The first line has `n`. The second line has `n` numbers, one for each switch.

## Output

Print the remainder of the sum when you divide it by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 200,000`
- each number is from `0` to `1,073,741,823`
