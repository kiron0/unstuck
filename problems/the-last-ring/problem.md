---
title: The last ring
level: hard
topic: dynamic-programming
added: 2026-12-29T19:17:00+06:00
summary: Bells are taken down one by one, and each one rings once more with its two neighbours. How loud can it get in total?
time: 2
memory: 256
samples: 2
notes:
  - Take down bell 2 first, for 3 × 1 × 5 = 15. Then bell 3 has the neighbours 3 and 2, for 3 × 5 × 2 = 30.
  - The first and the last bell stay, so only one bell rings, with 2 × 4 × 3 = 24.
hints:
  - Try to decide which bell is taken down first. Its neighbours are known. But what happens to the two sides after that?
  - After the first bell, the left and the right side are still connected, because they become neighbours. Which bell cuts the row into two sides that never meet?
  - It is the bell that is taken down last. At that moment, only the two outer bells are left beside it, so its loudness is known. Everything before happens completely to its left or completely to its right. So solve all stretches from short to long.
quiz:
  options: [greedy, fenwick-trees, tries]
  tell: >-
    The best order of steps is wanted, and each step changes the neighbours. A stretch between two fixed bells is a smaller problem of the same kind.
thinking:
  limits: >-
    With 400 bells, there are far too many orders. But there are only 80,000 stretches, and each one can be tried with 400 last bells.
  slow: >-
    Try each bell as the next one, and solve the rest. Even if you save the result for each set of bells, this only works for about 20 bells.
  pattern: >-
    If the first step mixes everything, look at the last step. It is the only one where you know the whole situation. The rest falls into two parts that do not touch each other.
  build: >-
    Let best[left][right] be the loudest total for all bells between left and right, while these two still hang. For each bell between them as the last one, add its ring together with left and right, the best total of its left side and the best total of its right side. Keep the largest sum. The answer is the stretch between the first and the last bell.
  corners: >-
    With two bells, nothing is taken down and the answer is 0. Shorter stretches must be ready before longer ones, so watch the order of your loops. The neighbours in the last ring are the two outer bells, and not the bells that hung next to it in the beginning.
complexity:
  time: O(n³)
  space: O(n²)
  why: Each stretch tries all bells inside as the last one. This makes about n³ / 6 steps.
method:
  name: Decide the last step first
  spot:
    - Things are removed one by one, and the neighbours change
    - The first choice does not split the problem
    - n is at most a few hundred
  steps:
    - Describe a stretch by its two fixed ends.
    - Try each item inside as the last one.
    - Add the results of both sides, which are independent now.
    - Go from short stretches to long ones.
  why: >-
    Take any order for the bells between two fixed ones, and look at the bell that is taken down last. It hangs there the whole time. So a bell to its left never gets a neighbour from the right of it, and the other way round. You can change how the steps of both sides are mixed, and no ring changes. That is why both sides can be solved alone, and the best total is the sum of both best totals and the last ring.
ways:
  - name: All orders
    time: O(n!)
    note: Only for checking, up to about 9 bells.
  - name: One result for each set of bells
    time: O(2ⁿ × n)
    note: Up to about 20 bells.
  - name: The last bell for each stretch
    time: O(n³)
    note: Works with loops or with saved recursive calls.
tips:
  - Let left run downwards and right run upwards. Then all shorter stretches are ready.
  - Write down what an empty stretch means. Here, two bells next to each other have the total 0.
  - The same table solves other problems, such as the best order to multiply matrices or the cheapest way to cut a shape with many corners into triangles.
twists:
  - change: The total should be as quiet as possible.
    then: Take the smallest sum, and start each stretch with a very large number.
  - change: Print the order in which the bells are taken down.
    then: Save the last bell of each stretch. Print the left side, the right side and then this bell.
  - change: The outer bells are taken down, too, and a missing neighbour counts as 1.
    then: Add one more bell with the number 1 at both ends.
practice:
  name: Burst Balloons
  url: https://leetcode.com/problems/burst-balloons/
bug:
  hints:
    - In the samples, the stretch to the right of the last bell is always empty.
    - Write down the order in which the stretches are solved. Is each shorter one ready when you need it?
  broken: 'for (let left = 0; left <= n - 3; left++) {'
  fixed: 'for (let left = n - 3; left >= 0; left--) {'
  why: A stretch needs the results of the stretches that begin farther to the right. The broken line solves them later, so it adds zeros in their place.
---
`n` bells hang on a rope, and each one has a number. The first and the last bell stay there forever. The others are taken down one by one, and you choose the order.

When a bell is taken down, it rings one last time, together with the nearest bell on its left and the nearest bell on its right that still hang there. The loudness of this ring is the product of the three numbers.

What is the largest possible sum of all rings?

## Input

The first line has `n`. The second line has the `n` numbers in the order of the bells.

## Output

Print the largest sum.

## Limits

- `2 ≤ n ≤ 400`
- each number is from `1` to `100`
