---
title: A board game with odd dice
level: hard
topic: dynamic-programming
added: 2026-12-31T02:30:00+06:00
summary: Each square of a board has its own die, and all of them have a side with 0. How many throws do you need on average?
time: 2
memory: 256
samples: 2
notes:
  - On each of the first two squares, you go on with every second throw. So you need 2 throws on average for each of them, and 4 in total.
  - From square 2, you need 2 throws. From square 1, the average is 5/2. As 2 times 500,000,006 leaves the remainder 5, this is the number to print.
hints:
  - Suppose that you know the average number of throws from all later squares. How do you get it for this square?
  - One throw is made in any case. Then you are on one of the next squares or still here. What do you do with the unknown value of this square itself, which appears on both sides?
  - Bring it to one side. With sides from 0 to s, the value is (s + 1 + the sum of the next s values) divided by s. Go from the last square to the first one, and keep sums from the end, so that each sum costs only one step.
quiz:
  options: [prefix-sums, games, number-theory]
  tell: >-
    The value of a square follows from the values of later squares. Going from the end to the start, each one is computed once.
thinking:
  limits: >-
    There are up to 200,000 squares, and a die can have up to 200,000 sides. Adding up all later values for each square can take 20,000,000,000 steps. Sums from the end make each square cheap.
  slow: >-
    For each square from the end, add up the values of all squares that the die can reach. With exact fractions, this works for a few dozen squares.
  pattern: >-
    You can only move forwards, so a square depends only on itself and on later ones. The part with itself is a simple equation.
  build: >-
    The last square has the value 0. For the square before it and all others, take the sum of the values of the next s squares as a difference of two sums from the end. Add s + 1 and divide by s. In this kind of counting, dividing means multiplying by the inverse of s. Compute the inverses of all numbers up to n first.
  corners: >-
    A difference of two remainders can be negative, so add the modulus. Products of two remainders have up to 19 digits, which is too much for ordinary numbers in TypeScript. The value of the last square is 0 and not 1.
complexity:
  time: O(n)
  space: O(n)
  why: All inverses together take n steps, and each square needs a few steps with the sums.
method:
  name: Average from the end, with yourself on one side
  spot:
    - An average number of steps is asked for
    - You can stay where you are with some chance
    - Otherwise, you only move forwards
  steps:
    - Give the goal the value 0.
    - Write one step plus the average of what follows.
    - Solve for the own value.
    - Use sums from the end for the rest.
  why: >-
    Let E be the average for a square with a die from 0 to s, and let S be the sum of the averages of the next s squares. After one throw, each of the s + 1 results is equally likely. So E is 1 plus (E + S) divided by s + 1. Multiply by s + 1 and move E to one side, and you get s × E = s + 1 + S. As s is at least 1, you can divide by it. The averages are fractions, and counting with remainders keeps all these steps right, because the modulus is a prime and never divides s.
ways:
  - name: Exact fractions
    time: O(n²) steps with huge numbers
    note: Good for testing with few squares.
  - name: Add up the next squares each time
    time: O(n²)
    note: Right, but slow for large dice.
  - name: Sums from the end
    time: O(n)
    note: One more list makes each sum a single difference.
tips:
  - For averages, start at the goal. From there, you know the value, and all others follow.
  - Test your formula with a coin. If you go on with a chance of one half, you need 2 throws on average.
  - All inverses up to n can be computed in one loop. The inverse of i is minus (p / i, rounded down) times the inverse of the remainder of p after dividing by i.
twists:
  - change: Some squares send you back to the start.
    then: The value of the start appears in many places. Write each value as a × start + b, and solve for the start at the end.
  - change: You want the chance to visit square k.
    then: Go from the start and hand the chances on. Leave out the side with 0, because it changes nothing in the end.
  - change: You can choose one of two dice on each square.
    then: Remainders cannot be compared, so use ordinary decimal numbers and take the smaller average.
practice:
  name: Sugoroku 3
  url: https://atcoder.jp/contests/abc263/tasks/abc263_e
bug:
  hints:
    - In the samples, no product is larger than about 3,000,000,000.
    - How many digits does the product of two numbers near 1,000,000,000 have? Can it be stored exactly?
  broken: 'const multiply = (x: number, y: number) => (x * y) % MOD'
  fixed: 'const multiply = (x: number, y: number) => (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD'
  why: Numbers in TypeScript are exact only up to about 9,007,199,254,740,992. The product of two remainders can be over 100 times larger, so its last digits are lost and the remainder is wrong. Splitting one factor keeps every step small enough.
---
A board game has `n` squares in a row. You start on square 1, and the goal is square `n`. On each square, except the last one, there is a special die.

The die on square `i` shows the numbers 0, 1, 2 and so on up to `s_i`, and each of them has the same chance. You throw the die of your square and go forward by this number. If it shows 0, you stay and throw again next time. The dice are made so that you can never go beyond square `n`.

How many throws do you need on average until you reach the goal?

## Input

The first line has `n`. The second line has the numbers `s_1` to `s_(n-1)`.

## Output

The answer is always a fraction `P / Q`. Print the number `R` from `0` to `1,000,000,006` for which `R × Q` and `P` leave the same remainder after dividing by `1,000,000,007`. There is always exactly one such number.

## Limits

- `2 ≤ n ≤ 200,000`
- each `s_i` is from `1` to `n - i`
