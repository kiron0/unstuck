---
title: One button, one number
level: hard
topic: number-theory
added: 2026-12-30T16:30:00+06:00
summary: Each press multiplies the shown number by a and keeps the remainder. How many presses until the wanted number appears?
time: 2
memory: 256
samples: 2
notes:
  - The first machine shows 1, 2, 4, 8, 5, 10, 9, so 9 appears after 6 presses. The second one only ever shows 1, 2 and 4. The third one shows 1 before any press.
  - 3 to the power of 4 is 81, and this is the first time that 81 appears.
hints:
  - Pressing again and again works, but it can take almost p presses. Could you make one large jump of 1,000 presses at once?
  - Large jumps alone can miss the wanted number. But if you know all numbers from which you would reach a landing place in fewer than one jump, you only need to hit one of them.
  - Take the wanted number and imagine 0, 1, 2 and more presses after it, up to one jump. Store them all in a map. Then jump from 1 with big jumps until you land on a stored number. The difference gives the presses.
quiz:
  options: [binary-search, graphs, bits]
  tell: >-
    The numbers are powers of a with the remainder of a prime, and the exponent is wanted. This is a question about remainders, and it can be solved by splitting the exponent into two parts.
thinking:
  limits: >-
    The prime goes up to 90,000,000, and there are up to 50 machines. Pressing step by step can need 4,500,000,000 presses in total. The square root of the prime is below 9,500.
  slow: >-
    Press the button and count until the number appears or the machine shows 1 again. It is right, but slow for large primes.
  pattern: >-
    Each number of presses can be written as some big jumps minus a few single presses. Both parts are at most the square root of p. So you can prepare one part and search with the other one.
  build: >-
    If the wanted number is 1, the answer is 0. Otherwise, let s be the square root of p, rounded up. Store the numbers b, b × a, b × a × a and so on for 0 to s - 1 presses in a map. If a number comes twice, keep the later one. Work out the big jump, a to the power of s. Then jump from 1 with 1, 2, 3 up to s jumps. When you land on a stored number, the answer is the number of jumps times s minus the stored presses.
  corners: >-
    If a is 1, only 1 ever appears. If the powers of a repeat early, the map meets the same number more than once, and only the largest count gives the fewest presses. Products go up to 8,100,000,000,000,000, which needs 64 bits in C++ and still fits into a normal number in JavaScript.
complexity:
  time: O(q √p)
  space: O(√p)
  why: For each machine, about √p numbers are stored and at most √p big jumps are made.
method:
  name: Small steps and giant steps
  spot:
    - The exponent is wanted, not the power
    - The number of possible exponents is too large to try
    - Its square root is small enough
  steps:
    - Choose the jump size s near the square root.
    - Store the goal after 0 to s - 1 small steps.
    - Make jumps of size s from the start.
    - At the first match, subtract the small steps from the jumps.
  why: >-
    Because p is prime and a is not 0, multiplying by a can be undone. So i big jumps from 1 meet j single presses after b exactly if i × s - j presses lead from 1 to b. Each number x from 1 to s × s can be written in exactly one way as i × s - j with i from 1 to s and j from 0 to s - 1. The powers of a repeat after at most p - 1 presses, and this is not more than s × s, so an answer cannot be missed. Fewer jumps always give a smaller x, whatever j is. So the first jump with a match is the right one, and with the largest j for this number, x is as small as possible.
ways:
  - name: Press step by step
    time: O(p)
    note: Good for small primes and for testing.
  - name: Small steps and giant steps
    time: O(√p)
    note: The standard way. A map finds each match at once.
  - name: Sorted list instead of a map
    time: O(√p log p)
    note: Sort the small steps and search in them. Useful if you have no fast map.
tips:
  - Put the small steps on the side of the goal and subtract them. Then you never have to divide with remainders.
  - Splitting a search into two halves works for many tasks. Prepare all results of one half and look up the other one.
  - Check your answer by working out the power again. This takes only a few steps and finds most mistakes.
twists:
  - change: The divisor is not a prime.
    then: Take out common divisors with a first, press by press, and check these small exponents alone. Then the rest can be undone again.
  - change: There are many wanted numbers for the same machine.
    then: Store the powers of a once with more small steps, and make fewer big jumps for each wanted number.
  - change: Each press multiplies by a and also adds c.
    then: A row of presses is still one multiplication and one addition. Small and giant steps work with these pairs too.
practice:
  name: Discrete Logging
  url: https://onlinejudge.org/external/102/p10225.pdf
bug:
  hints:
    - In the samples, no number is stored twice.
    - Take p = 101 and a = 100. The machine shows only 1 and 100 in turn. Which stored count gives the fewest presses?
  broken: if (!after.has(value)) after.set(value, presses)
  fixed: after.set(value, presses)
  why: The broken line keeps the first count for a number. When the powers of a repeat within one jump, a later count for the same number leads to fewer presses in total, because it is subtracted. So the later count must replace the earlier one.
---
In a museum, there are `q` strange counting machines. Each one has a display and only one button. At the start, the display shows 1.

Each machine has two fixed numbers, a prime `p` and a number `a`. When you press the button, the machine multiplies the shown number by `a`, divides the result by `p` and shows the remainder.

For each machine, there is a sign with a number `b`. What is the smallest number of presses after which the display shows `b`?

## Input

The first line has `q`, the number of machines. Each of the next `q` lines has the three numbers `p`, `a` and `b` of one machine.

## Output

For each machine, print one line with the smallest number of presses. If `b` never appears, print `-1`.

## Limits

- `1 ≤ q ≤ 50`
- `2 ≤ p ≤ 90,000,000`, and `p` is a prime number
- `1 ≤ a, b < p`
