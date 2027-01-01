---
title: The smallest turn of the camera
level: hard
topic: geometry
added: 2027-01-01T13:22:00+06:00
summary: Around a lookout, find the two towers with the smallest angle between them, and compare angles exactly.
time: 3
memory: 256
samples: 2
notes:
  - Towers 1 and 3 are only about 27 degrees apart. From tower 2, it is 90 degrees to tower 1 and about 117 degrees to tower 3.
  - There are only two towers, and they stand on opposite sides. The turn is 180 degrees.
hints:
  - Comparing all pairs is too slow. Which pairs can have the smallest angle at all?
  - Sort the towers by their direction around the lookout. Only neighbours in this circle can be the best pair. Do not forget the pair of the last and the first one.
  - Decimal numbers are not exact enough to compare two angles that are almost the same. Use whole numbers. What do the dot product and the cross product of two arrows say about the angle between them?
quiz:
  options: [binary-search, two-pointers, greedy]
  tell: >-
    Points are seen from one fixed place, and only their directions matter. So sort by direction and compare with whole numbers.
thinking:
  limits: >-
    With 100,000 towers, there are about 5,000,000,000 pairs. After sorting, only 100,000 pairs of neighbours are left. All coordinates are at most 1,000, so the products stay small enough to be exact.
  slow: >-
    Compute the angle for every pair of towers, and keep the smallest one.
  pattern: >-
    If a third tower stands between two others, it makes the angle with one of them even smaller. So the best pair has nobody in between. And an angle can itself be drawn as an arrow, with the dot product to the right and the cross product upwards.
  build: >-
    Sort the towers around the circle. First split them into the upper and the lower half, and then use the cross product. For each pair of neighbours, compute the dot product and the cross product without its sign. This is an arrow with exactly the angle between the two towers. Compare two such arrows again with a cross product. If the angles are equal, compare the numbers of the towers.
  corners: >-
    The circle is closed, so the last tower and the first one are neighbours too. With two towers, both pairs are the same one. Two towers can be exactly opposite. Equal angles really happen, and then the rule about the smallest numbers decides.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes most of the time. After it, there is one walk around the circle.
method:
  name: Sort by direction, compare angles as arrows
  spot:
    - Everything is seen from one fixed point
    - Angles have to be compared
    - Rounding could give a wrong answer
  steps:
    - Sort the points around the circle with cross products.
    - Look only at neighbours, and close the circle.
    - Write each angle as the arrow of dot and cross product.
    - Compare two of these arrows with a cross product.
  why: >-
    Suppose the best pair had another tower inside its angle. This tower is in a different direction than both, so it splits the angle into two smaller ones. Then the pair was not the best, so the best pair consists of neighbours. Now take two arrows with the lengths a and b and the angle w between them. Their dot product is a × b × cos w, and the cross product without its sign is a × b × sin w. So the arrow made of both numbers points exactly in the direction w, and its length does not matter. All these arrows lie in the upper half. There, one angle is smaller than another one exactly if the cross product from the first arrow to the second one is above 0. All of this uses only whole numbers, so nothing is rounded.
ways:
  - name: All pairs
    time: O(n²)
    note: Good for testing.
  - name: Angles as decimal numbers
    time: O(n log n)
    note: Sort by the result of atan2, and subtract neighbours. It is short, but two different angles can look equal after rounding.
  - name: Whole numbers only
    time: O(n log n)
    note: The same walk, but each comparison is exact.
  - name: Mixed
    time: O(n log n)
    note: Different directions here are never closer than about 1 / 2,000,000. So sorting with atan2 is safe, and only the comparison of the angles has to be exact.
tips:
  - Try to avoid angles as numbers. Dot and cross products answer most questions about them.
  - Check how large the products get. Here, a product of two products is at most 8,000,000,000,000.
  - Remember that a circle has no end. The pair of the last and the first item is often forgotten.
twists:
  - change: The largest angle between two towers is asked.
    then: Neighbours do not help any more. For each tower, look for those closest to the opposite direction, with a second finger around the circle.
  - change: All towers should fit into one photo. How wide must it be?
    then: Find the largest gap between two neighbours. The photo needs the rest of the circle.
  - change: Several towers can be in the same direction.
    then: Then the smallest angle is 0, and you only have to find two equal directions, for example with a map of shortened directions.
practice:
  name: Nearest vectors
  url: https://codeforces.com/problemset/problem/598/C
bug:
  hints:
    - In the samples, the best two towers stand next to each other in the sorted list.
    - One tower is a little above the line to the right, and another one is a little below it. Where are they in the sorted list?
  broken: 'for (let i = 0; i < n - 1; i++) check(order[i], order[(i + 1) % n])'
  fixed: 'for (let i = 0; i < n; i++) check(order[i], order[(i + 1) % n])'
  why: The list begins at one direction, but the circle does not. The last tower and the first one are neighbours as well.
---
From a lookout in the middle of a wide plain, you can see `n` towers in all directions. The lookout is at the point `(0, 0)`, and the towers are at points with whole numbers.

Your camera points at one tower. Then you turn it until it points at another one. You can turn it in both directions, so the turn is never more than 180 degrees.

Which two towers need the smallest turn? If several pairs need exactly the same smallest turn, take the pair in which the smaller number is as small as possible. If there are still several, the larger number should be as small as possible too.

## Input

The first line has `n`. Each of the next `n` lines has two numbers `x` and `y`, the place of a tower.

## Output

Print the numbers of the two towers, the smaller one first.

## Limits

- `2 ≤ n ≤ 100,000`
- `-1,000 ≤ x, y ≤ 1,000`
- no tower is at the lookout
- no two towers are in exactly the same direction
