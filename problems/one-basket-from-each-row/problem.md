---
title: One basket from each row
level: medium
topic: dynamic-programming
added: 2027-01-01T06:21:00+06:00
summary: Choose one value from each row of a table. Steps to the side between two rows cost something. Maximise the rest.
time: 3
memory: 256
samples: 2
notes:
  - Take 9, 8 and 9. You go one place to the left twice, and each step costs 2. So 26 - 4 = 22.
  - Stay in the same column. With 5 and 2, or with 1 and 6, you get 7. Going to the side would cost 10.
hints:
  - Suppose that you know the best result for each place in the row before. How do you get the best result for one place in the next row?
  - It is the value of the place, plus the largest of "old result minus the steps to the side". For one place, this looks at the whole old row. Split the old places into those on the left and those on the right.
  - Walk through the row from the left with one number, the best you can bring along. At each place it loses the cost of one step, or it is replaced by the old result of this place if that is larger. Do the same from the right.
quiz:
  options: [greedy, prefix-sums, shortest-paths]
  tell: >-
    You choose one item in each row, and only the last place matters for what comes next. So keep the best result for each place.
thinking:
  limits: >-
    The table has up to 200,000 places in total. If it has 2 rows with 100,000 places each, looking at the whole old row for each place takes 10,000,000,000 steps. So each place may only take a few steps.
  slow: >-
    For each place, try all places in the row before, and subtract the cost of the steps between them.
  pattern: >-
    The cost of the steps grows evenly with the distance. So if you move one place to the right, every offer from the left gets worse by the same amount. The best of them stays the best, and only the new place can beat it.
  build: >-
    Begin with the first row as the best results. For each further row, make a new list. Walk from left to right, and carry the best offer. Before each place, it loses the cost of one step. Compare it with the old result of this place, and write the larger one down. Then walk from right to left in the same way, and keep the larger one of both. At the end, add the values of the row.
  corners: >-
    With one row, the answer is the largest value. With one column, there is nothing to choose. If a step costs 0, every place can use the best old result. The result can become large, up to about 200,000,000,000,000.
complexity:
  time: O(n × m)
  space: O(m)
  why: For each row, there are two walks and one addition per place.
method:
  name: Carry the best offer from both sides
  spot:
    - One choice in each row
    - The price depends on the distance between two choices
    - The price grows evenly with the distance
  steps:
    - Write the rule with a maximum over the whole old row.
    - Split it into offers from the left and from the right.
    - Carry the best offer along, and lower it with each step.
    - Take the better one of both walks.
  why: >-
    Fix a place j in the new row. The best old place is either at j, to the left of it, or to the right. Look at the walk from the left. After place j, the carried number is the largest value of "old result of i minus the cost for j - i steps" over all i up to j. This is true at the first place. If it is true at place j - 1, then one step more makes all these offers smaller by the same cost, so the largest one stays the largest. The only new offer is the old result of j itself, and the walk compares with it. So it is true at place j as well. The walk from the right does the same for all i from j on. Together, they have looked at the whole old row.
ways:
  - name: Try all old places
    time: O(n × m²)
    note: Good for testing, and fine for narrow tables.
  - name: Largest values of both sides
    time: O(n × m)
    note: Store the largest "old result + cost × i" from the left and the largest "old result - cost × i" from the right. Then no number has to be lowered.
  - name: Carry one number
    time: O(n × m)
    note: The same idea with less memory.
tips:
  - When a distance stands in a formula, split it into the left and the right side. Then it loses its absolute value.
  - First write the slow rule. Then ask what changes if you move one place on.
  - Keep only the last row of results, because no older one is needed.
twists:
  - change: You may move at most k places to the side.
    then: Now offers can expire. Keep them in a queue for each side, and drop the ones that are too far away.
  - change: The price is the square of the distance.
    then: Then the offers do not lose the same amount with each step. Each old place becomes a parabola, and you need the upper border of all parabolas.
  - change: You want to know which places to choose.
    then: Carry the place of the best offer along with its value. At the end, walk back from the last row.
practice:
  name: Maximum Number of Points with Cost
  url: https://leetcode.com/problems/maximum-number-of-points-with-cost/
bug:
  hints:
    - In the samples, it is never good to go to the right.
    - Take two rows with the values 9, 0 and 0, 9, and a step that costs 1. Which way is the best one?
  broken: 'from[j] = offer'
  fixed: 'from[j] = Math.max(from[j], offer)'
  why: The second walk has to keep the result of the first one if that is better. The broken line throws away all offers from the left.
---
On a fruit farm, full baskets stand between the trees. There are `n` rows with `m` baskets each. You know how much each basket is worth.

You walk through the farm from the first row to the last one, and you may take exactly one basket from each row. From a basket, you go straight on to the next row. Then you can walk to the left or to the right along this row. Each step to the side, from one basket to the next, costs you `c`.

You can start at any basket of the first row.

What is the largest possible worth of your baskets, minus the cost of all steps to the side?

## Input

The first line has `n`, `m` and `c`. Each of the next `n` lines has `m` numbers, the worth of the baskets in this row.

## Output

Print the largest possible result.

## Limits

- `1 ≤ n, m` and `n × m ≤ 200,000`
- `0 ≤ c ≤ 1,000,000`
- each basket is worth from `0` to `1,000,000,000`
