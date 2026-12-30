---
title: Same pay per basket
level: hard
topic: heaps
added: 2026-12-30T03:20:00+06:00
summary: You need k people for the harvest. All get the same pay per basket, and each one has a smallest wish. What does it cost?
time: 2
memory: 256
samples: 2
notes:
  - Take the first and the third person. The first one wants 35 coins for 10 baskets, so a basket must bring 3.5 coins. For 10 + 5 baskets, this is 52.5, rounded up to 53.
  - Everybody is needed. The second and the third person want 4 coins for each basket, so all 6 baskets together cost 24.
hints:
  - Suppose that you have already chosen your k people. What is the price for a basket then, and what is the total cost?
  - The price is set by the one person who wants the most per basket. What if you decide who this person is? Whom would you take beside them?
  - Sort all people by their wish per basket. Go through them, and let each one set the price. From all people so far, you want the k with the fewest baskets. Keep them in a heap that can throw out the largest.
quiz:
  options: [strings, trees, two-pointers]
  tell: >-
    The cost depends on two things, the highest price and a sum. If you go through the prices in order, you always need the smallest ones of a growing group.
thinking:
  limits: >-
    There are up to 100,000 people. To sort all smaller ones again for each possible price takes billions of steps.
  slow: >-
    Let each person set the price once. Take everybody who agrees with this price, sort them by baskets, and add up the k smallest numbers.
  pattern: >-
    Two values fight against each other here. Fix one of them, the price, by going through it in order. Then only the sum is left, and it should be as small as possible.
  build: >-
    Sort by wish divided by baskets. Go through the people, put the baskets of each one into a heap with the largest on top, and add them to a sum. If there are more than k people in the heap, take out the largest number. If there are exactly k, the cost is the sum times the wish per basket of the current person. Keep the smallest cost.
  corners: >-
    The current person can be thrown out at once. Then the price is a little too high for the group, but this group was already counted with its right price before. Compare fractions by multiplying, so that nothing is rounded. Round up only at the very end of each computation.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes the most time. Each person enters the heap once and leaves it at most once.
method:
  name: Fix the largest, sum up the rest
  spot:
    - The cost is the largest of one value times the sum of another
    - Exactly k things must be chosen
    - All pairs or groups are far too many
  steps:
    - Sort by the value whose largest one counts.
    - Go through the list, and let each item be the largest.
    - Keep the k smallest of the other value in a heap.
    - Compute the cost whenever there are k items.
  why: >-
    Look at the best group, and at the person in it who wants the most per basket. When you reach this person in the sorted list, all others of the group are already there. The heap holds the k smallest numbers of baskets among all people so far, so its sum is not larger than the sum of the best group. So the cost that you compute here is not larger than the best one. And each cost that you compute is enough for a real group, because everybody in the heap accepts the current price. So the smallest one is exactly right.
ways:
  - name: Sort again for each price
    time: O(n² log n)
    note: Good for checking.
  - name: Sort once, and keep a heap
    time: O(n log n)
    note: The heap repairs the group in a few steps for each new price.
  - name: Two trees for the baskets
    time: O(n log n)
    note: Fenwick trees with counts and sums over the numbers of baskets give the k smallest as well. More code.
tips:
  - If you see a largest value times a sum, or a smallest value times a sum, think of this method first.
  - To compare a / b with c / d, compare a × d with c × b. This is exact for positive whole numbers.
  - You need a heap with the largest on top, although you want the smallest ones. It must show you whom to throw out next.
twists:
  - change: You choose k things, and the value is the smallest speed times the sum of the strengths. It should be as large as possible.
    then: Sort by speed from fast to slow, and keep the k largest strengths in a heap with the smallest on top.
  - change: You may take at most k people, but you need at least b baskets.
    then: Then few people with many baskets can be better. This is a harder task with a table over the baskets.
  - change: Two people refuse to work together.
    then: Compute the answer once without the first and once without the second, and take the smaller one.
practice:
  name: Minimum Cost to Hire K Workers
  url: https://leetcode.com/problems/minimum-cost-to-hire-k-workers/
bug:
  hints:
    - In the samples, whoever wants more coins for the day also wants more for each basket.
    - One person wants 10 coins for one basket, and another one wants 20 coins for ten. Who sets the price?
  broken: 'people.sort((one, other) => one[1] - other[1])'
  fixed: 'people.sort((one, other) => one[1] * other[0] - other[1] * one[0])'
  why: The broken line sorts by the coins for the whole day. But the price depends on the coins for one basket, so somebody in the heap may not accept the current price.
---
The berries are ripe, and you need exactly `k` people for one day of harvest. There are `n` people who would like to come. You know how many baskets each of them fills in a day.

To be fair, you pay everybody the same price for each basket. The price does not have to be a whole number. But each person also has a wish. They only come if they earn at least this number of coins on the day.

You choose the `k` people and the price. What is the smallest number of coins that you need for all of them together?

## Input

The first line has `n` and `k`. Each of the next `n` lines has `q` and `w` for one person, the number of baskets in a day and the smallest number of coins for this day.

## Output

Print the smallest total cost, rounded up to a whole number of coins.

## Limits

- `1 ≤ k ≤ n ≤ 100,000`
- `1 ≤ q ≤ 10,000`
- `1 ≤ w ≤ 1,000,000`
