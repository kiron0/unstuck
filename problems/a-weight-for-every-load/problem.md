---
title: A weight for every load
level: medium
topic: greedy
added: 2026-12-31T10:20:00+06:00
summary: A market stand has some weights for its scale. How many more are needed to weigh every load up to m?
time: 1
memory: 256
samples: 2
notes:
  - Buy a 1 and a 2. With 1, 2, 3 and 3, you can make every weight from 1 to 9.
  - The weight 20 is too heavy to help. Buy a 1, a 2 and a 4.
hints:
  - Suppose that you can already make every weight from 1 to r. You get one more weight w. Up to which number can you go now?
  - If w is at most r + 1, you can go up to r + w without a gap. If w is larger, there is a gap at r + 1. Which weights can close this gap?
  - Only a weight of at most r + 1 can. The best one is exactly r + 1, because it takes you the farthest. So go through your weights from light to heavy, and buy r + 1 whenever the next one is too heavy.
quiz:
  options: [dynamic-programming, binary-search, bits]
  tell: >-
    There is always a first number that you cannot make, and there is one best way to repair it. So you can go step by step and never have to take a choice back.
thinking:
  limits: >-
    The number m can be up to 1,000,000,000,000,000, so you cannot keep a table with all sums. But each bought weight doubles the range, so at most 50 are needed.
  slow: >-
    Keep a table of all sums that you can make. Look for the first gap, buy this weight, and update the table. This is right, but works only for small m.
  pattern: >-
    You do not need to know all sums. If you go from light to heavy, the sums always form one range from 0 to r without gaps, so the single number r describes everything.
  build: >-
    Sort the weights and start with r = 0. As long as r is less than m, look at the lightest weight that is not used yet. If it is at most r + 1, use it, and r grows by its weight. If it is heavier, or if there is none left, buy the weight r + 1 and count it. Then r becomes 2 × r + 1.
  corners: >-
    A weight of exactly r + 1 fits, because it closes the gap itself. Without a weight of 1, you always have to buy one. Weights that are heavier than m are never reached. Stop as soon as r is at least m, even if there are weights left.
complexity:
  time: O(n log n + log m)
  space: O(n)
  why: Sorting is the most work. After that, each weight is used once, and each bought one doubles the range.
method:
  name: Grow a range without gaps
  spot:
    - All numbers up to a limit must be possible as sums
    - Each item can be used once
    - The question is about the first gap
  steps:
    - Sort the items.
    - Keep the end r of the range without gaps.
    - Use the next item if it is at most r + 1.
    - Otherwise, add r + 1.
  why: >-
    All sums from 0 to r are possible with the weights used so far. With a weight w of at most r + 1, you also get all sums from w to r + w, and the two ranges touch or overlap. If all unused weights are heavier than r + 1, then r + 1 cannot be made, so you must buy something of at most r + 1. Whatever you buy, the new range ends at r plus this weight at most. So r + 1 is at least as good as every other choice, and a longer range never makes the rest harder.
ways:
  - name: Table of all sums
    time: O((n + log m) × m)
    note: Shows every gap directly. Only for small m.
  - name: Sorted weights and one range
    time: O(n log n)
    note: A few lines, and m can be gigantic.
tips:
  - When you have to make all numbers up to a limit, follow the first one that is missing.
  - The same walk without buying gives the smallest sum that cannot be made. This is a well-known question of its own.
  - Without any weights, you buy 1, 2, 4, 8 and so on. This is why computers count in twos.
twists:
  - change: Weights may lie on both sides of the scale.
    then: Then a weight can also be subtracted, and with 1, 3, 9 and 27, you reach every number up to 40. The next weight may be up to 2 × r + 1.
  - change: You may use every weight as often as you like.
    then: Now one weight of 1 is enough for everything. The better question is how few pieces you need, which is a table over all sums.
  - change: You want to know which weights to buy.
    then: Write down r + 1 each time you buy. This is one possible answer with the fewest weights.
practice:
  name: Patching Array
  url: https://leetcode.com/problems/patching-array/
bug:
  hints:
    - In the samples, no weight is exactly one more than what you can already make.
    - You have only a weight of 1, and m is 1. Do you have to buy anything?
  broken: 'if (next < weights.length && weights[next] <= reach) reach += weights[next++]'
  fixed: 'if (next < weights.length && weights[next] <= reach + 1) reach += weights[next++]'
  why: The first number that is missing is reach + 1. A weight of exactly this size closes the gap. The broken line does not use it and buys another one of the same size.
---
A market stand has an old scale with two pans. The goods go on the left pan, and the weights go on the right pan. The stand has `n` weights, and each one weighs a whole number of grams.

A load of some size can be weighed if some of the weights together are exactly as heavy. Each weight can be used at most once for a load, and weights never go on the left pan.

The owner wants to weigh every load of 1, 2, 3 and so on, up to `m` grams. A shop sells weights of any whole number of grams. How many weights must the owner buy at least?

## Input

The first line has `n` and `m`. The second line has the `n` weights in any order.

## Output

Print the smallest number of weights to buy.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ m ≤ 1,000,000,000,000,000`
- each weight is from `1` to `1,000,000,000`
