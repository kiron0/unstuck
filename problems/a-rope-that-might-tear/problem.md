---
title: A rope that might tear
level: hard
topic: dynamic-programming
added: 2026-12-30T10:20:00+06:00
summary: You have a few sample ropes and must find the exact weight they can carry. How many tests are enough in every case?
time: 2
memory: 256
samples: 2
notes:
  - Start with 2 kg. If the rope tears, test 1 kg with the other one. If it holds, only 3, 4 and 5 kg are left, and two more tests are enough for them. Start with 4 kg there.
  - Three ropes and four tests are enough for up to 14 weights. With 12 weights, the first test can be as low as 5 kg.
hints:
  - After each test, one of two things happens. The rope tears and only the lighter weights are left, or it holds and only the heavier ones are left. What do you still have in each case?
  - Trying every first weight for every number of weights is slow. Turn the question around. With a fixed number of tests and ropes, how many weights can you handle at most?
  - If the rope tears, you have one test and one rope less. If it holds, you only have one test less. So the most weights are the sum of both cases, plus the weight you just tested. Add tests until this is at least n.
quiz:
  options: [strings, graphs, stacks]
  tell: >-
    The best plan for many weights is made of the best plans for fewer weights, tests or ropes. Such smaller questions come up again and again, so keep their answers in a table.
thinking:
  limits: >-
    With up to a million weights, comparing all pairs of numbers of weights takes far too long. But with two or more ropes, only a small number of tests is needed.
  slow: >-
    For each number of weights and ropes, try every first weight and take the worse of the two cases. That is about n × n × k steps.
  pattern: >-
    The answer is small and the limit is large. In such a case, swap them. Make the number of tests an input of the table, and the number of weights its result.
  build: >-
    Let reach[j] be the most weights that can be handled with j ropes and the tests so far. One more test changes it to reach[j] + reach[j - 1] + 1. Repeat this until reach[k] is at least n. For the first weight, look at the value just before the last test. If the first rope holds, at most that many weights may be left. So the smallest first weight is n minus this value.
  corners: >-
    With one rope, you must go up kilogram by kilogram, so n tests are needed. Go through the ropes from many to few, because each value needs the old value of its neighbour. If reach[k] is exactly n, no further test is needed.
complexity:
  time: O(k × tests)
  space: O(k)
  why: Each test updates one row with k values. With one rope there are n tests, with two about the square root of 2n, and with many ropes about log n.
method:
  name: Swap the answer and the limit
  spot:
    - The answer is much smaller than the limits
    - More tries never make the result worse
    - The worst case of two outcomes counts
  steps:
    - Ask how much can be reached with a fixed number of tries.
    - Split it by the outcome of the first try.
    - Add tries until the wanted size is reached.
  why: >-
    Take any plan with t tests and j ropes. If its first rope tears, the lighter weights must be solved with t - 1 tests and j - 1 ropes. If it holds, the heavier ones must be solved with t - 1 tests and j ropes. So no plan can handle more weights than both parts and the tested weight together. And this number can really be reached, because you can put the first test exactly between the two parts. The first number of tests that reaches n is therefore the best one.
ways:
  - name: Try every first weight
    time: O(n² × k)
    note: Easy to write, and good for a few hundred weights.
  - name: Search the best first weight
    time: O(n × k × log n)
    note: With a heavier first weight, one case gets worse and the other gets better. So the best place can be found with binary search.
  - name: How far do t tests reach
    time: O(k × tests)
    note: One short row is enough.
  - name: Add up binomial numbers
    time: O(k × log n)
    note: The reach is C(t, 1) + C(t, 2) + ... + C(t, k). It grows with t, so you can search for the smallest t.
tips:
  - Halving is only best if you have enough ropes. With two ropes and 100 weights, starting at 50 can cost 50 tests, but 14 are enough.
  - Write down the reach for two ropes. It is 1, 3, 6, 10 and so on, so the steps get shorter by one each time.
  - A plan is good only if it is good in its worst case. A lucky early tear does not count.
twists:
  - change: You have as many ropes as you like.
    then: Then halving is best, and you need the smallest t with 2 to the power of t greater than n.
  - change: A rope that holds is used up as well.
    then: Both cases lose a rope. So a plan can use at most as many tests as there are ropes.
  - change: Heavy tests cost more than light ones.
    then: The number of tests no longer tells the price. Use a table over stretches of weights and try each first weight.
practice:
  name: Super Egg Drop
  url: https://leetcode.com/problems/super-egg-drop/
bug:
  hints:
    - In the samples, the plan could handle a few more weights than needed.
    - Take 6 weights and 2 ropes. Three tests reach exactly 6 weights. Does the loop stop there?
  broken: 'while (reach[k] <= n) {'
  fixed: 'while (reach[k] < n) {'
  why: The broken line adds one more test when the reach is exactly n, although all weights are already covered.
---
A factory makes a new kind of rope. It can carry some weight, and with even one kilogram more, it tears. This weight is a whole number from `0` to `n` kg, but nobody knows it yet.

You get `k` sample ropes that are all equally strong. In one test, you hang a weight from `1` to `n` kg on a rope. If the rope holds, it is as good as new. If it tears, it is gone.

You want to know the exact weight that this kind of rope can carry. How many tests do you need, if you plan them well but have bad luck? And how small can the first weight be in such a plan?

## Input

The first line has `n` and `k`.

## Output

Print the smallest number of tests that is enough in every case. Then print the smallest first weight with which this number can be kept.

## Limits

- `1 ≤ n ≤ 1,000,000`
- `1 ≤ k ≤ 100`
