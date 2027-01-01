---
title: Until all plates are empty
level: hard
topic: dynamic-programming
added: 2027-01-01T08:24:00+06:00
summary: A wheel picks a plate, and you eat one dumpling from it. How many turns does it take on average?
time: 4
memory: 256
samples: 2
notes:
  - The first turn always hits a full plate. Then only one of the two plates has a dumpling left, and it takes 2 turns on average to hit it. So the answer is 1 + 2 = 3.
  - The average is 4.5, which is the fraction 9 / 2. And 499122181 × 2 = 998244362 has the remainder 9.
hints:
  - Does it matter which plate has how many dumplings? What is enough to know about the table?
  - Only the numbers of plates with one, two and three dumplings matter. Let E(a, b, c) be the average number of turns from there. What can happen in the next turn?
  - With n plates, the turn hits a plate with one dumpling in a of n cases, and so on. In the other cases, nothing changes, so E stands on both sides. Solve for it. You get E = (n + a × E(a-1, b, c) + b × E(a+1, b-1, c) + c × E(a, b+1, c-1)) / (a + b + c).
quiz:
  options: [number-theory, games, greedy]
  tell: >-
    An average over random steps, and the future depends only on a small description of the present. So compute the average for each description, starting from the end.
thinking:
  limits: >-
    With 150 plates, there are up to 4^150 different tables. But only the three counts matter, and there are about 600,000 combinations of them. Each one needs only a few steps.
  slow: >-
    Keep the number of dumplings for each plate separately, and compute the averages for all such lists.
  pattern: >-
    Plates with the same number of dumplings are the same for the future. So count them. And a turn that hits an empty plate changes nothing, so the average appears on both sides of its own equation. This is solved by a simple step.
  build: >-
    Go through c from 0 upwards, then through b, and then through a. So the three tables with one dumpling less are always ready. Use the formula from the hints. For the division, multiply by the inverse of a + b + c modulo 998,244,353. The answer is the value for the counts at the beginning.
  corners: >-
    E(0, 0, 0) is 0. A plate with three dumplings becomes one with two, so b grows, and it can get larger than at the beginning. In TypeScript, the product of two remainders is too large for normal numbers, so split one of them.
complexity:
  time: O(n³)
  space: O(n³)
  why: There are about n³ / 6 combinations of counts, and each one needs a fixed number of steps.
method:
  name: Average from the end, without the idle turns
  spot:
    - An average number of random steps
    - Many items are the same for the future
    - Some steps change nothing
  steps:
    - Describe the state by counts.
    - Write the average as 1 plus the averages of the next states.
    - Bring the state itself to one side.
    - Compute the states in an order that goes backwards.
  why: >-
    Let s = a + b + c be the number of plates that are not empty. One turn is used in any case. Then a plate with one dumpling is hit in a of n cases, with two in b of n cases, with three in c of n cases, and an empty one in n - s of n cases. So E is 1 plus the averages of the four results, weighted with these shares. The last result is the same table again. Multiply by n and bring (n - s) × E to the left. Then s × E is n plus the three weighted averages, and dividing by s gives the formula. All three tables on the right have one dumpling less in total. So there is no circle, and the values can be computed one after another. With remainders, the same calculation works, because s is at most 150, and so it always has an inverse.
ways:
  - name: A value for each list of plates
    time: O(4^n × n)
    note: Good for testing with a few plates.
  - name: Recursion with memory
    time: O(n³)
    note: Easy to write, but it can get deep, so be careful with the limit for recursions.
  - name: Three loops
    time: O(n³)
    note: No recursion, and the order of the loops does all the work.
tips:
  - If things are interchangeable, count them. This turns gigantic state spaces into small ones.
  - If a state can lead to itself, solve the equation for it before you write any code.
  - Test averages with tiny cases that you can compute by hand.
twists:
  - change: There are up to five dumplings on a plate.
    then: Use five counts. This works for about 25 plates.
  - change: The wheel has sectors of different sizes.
    then: Now plates with the same number of dumplings are not equal any more, and the counts do not help. Another formula with inclusion and exclusion is needed.
  - change: You want the average number of turns until the first plate is empty.
    then: Set the value to 0 as soon as one plate has become empty. Then no turn is ever wasted.
practice:
  name: Sushi
  url: https://atcoder.jp/contests/dp/tasks/dp_j
bug:
  hints:
    - In the samples, no plate has three dumplings.
    - You eat one dumpling from a plate with three. Which of the three counts change?
  broken: 'if (c > 0) sum += c * average[c - 1][b][a]'
  fixed: 'if (c > 0) sum += c * average[c - 1][b + 1][a]'
  why: A plate with three dumplings does not disappear when you eat one. It becomes a plate with two, so b has to grow by 1.
---
On a round table, there are `n` plates. On each plate, there are one, two or three dumplings. In the middle, there is a wheel with `n` sectors of the same size, one for each plate.

In each turn, you spin the wheel. It stops at one of the plates, and each plate has the same chance. If there is at least one dumpling on this plate, you eat one of them. If the plate is empty, nothing happens, but the turn counts.

How many turns does it take on average until all plates are empty?

The average can be written as a fraction `p / q`. Print the number `x` from `0` to `998,244,352` for which `x × q` and `p` have the same remainder when they are divided by `998,244,353`. There is always exactly one such number.

## Input

The first line has `n`. The second line has `n` numbers, the dumplings on each plate.

## Output

Print the number `x`.

## Limits

- `1 ≤ n ≤ 150`
- each plate has `1`, `2` or `3` dumplings
