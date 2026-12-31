---
title: One sprinkler for the most plants
level: hard
topic: geometry
added: 2027-01-01T04:24:00+06:00
summary: Place a circle of radius r anywhere so that it covers as many points as possible. All whole numbers, no rounding.
time: 2
memory: 256
samples: 2
notes:
  - The plants at (0, 0), (4, 0), (4, 4) and (0, 4) all have a distance of about 2.83 from the point (2, 2). The plant at (9, 9) is too far away.
  - The two plants are 6 apart. A sprinkler in the middle between them reaches both, and they lie exactly on the edge.
hints:
  - There are endless places for the sprinkler. Take any good circle and push it around without losing a plant. When does it get stuck?
  - You can push it until two plants lie on its edge. For two plants and the radius r, there are at most two such circles. So try all pairs, and count the plants inside.
  - To avoid rounding, do not compute the centre. Let d be the way from plant A to plant B, D its squared length, and q the way from A to a plant P. Then P is inside if q·q - q·d ≤ (d × q) × √((4r² - D) / D). Compare both sides squared, but keep their signs.
quiz:
  options: [binary-search, two-pointers, backtracking]
  tell: >-
    A shape with a fixed size is placed freely in the plane. The best place can always be moved to one where points lie on its border, and there are only a few of those.
thinking:
  limits: >-
    There are at most 150 plants, so 22,350 ordered pairs. For each one, you test 150 plants, and this makes about 3,400,000 tests. All numbers stay below 9,007,199,254,740,992, so even normal numbers in TypeScript are exact.
  slow: >-
    For each group of plants, find the smallest circle around it, and check if its radius is at most r. There are far too many groups.
  pattern: >-
    You search among endless places, but the answer changes only when a plant crosses the edge. So it is enough to look at the circles that are held by two plants on the edge. This makes a finite list.
  build: >-
    Start with the answer 1. Go through all ordered pairs A and B. Skip the pair if it is more than 2r apart. The order decides which of the two circles is meant, so both are tried. For each plant, compute the left side and the right side, square them and keep the signs. Count the plants for which the left one is not larger.
  corners: >-
    If all plants are far apart, no pair counts, but one plant can always be reached. If a pair is exactly 2r apart, both circles are the same. A plant exactly on the edge gets water. With rounded numbers, such a plant is easily lost.
complexity:
  time: O(n³)
  space: O(n)
  why: There are about n² circles, and each one is tested with n plants.
method:
  name: Circles held by two points
  spot:
    - A circle with a fixed radius and a free centre
    - As many points as possible should be inside
    - There are only a few hundred points
  steps:
    - Start with one point as the smallest answer.
    - For each pair, take the two circles with both points on the edge.
    - Count the points in each circle.
    - Compare with whole numbers where it is possible.
  why: >-
    Take the best circle, and suppose that it covers at least two plants. The centre must be at most r away from each of them. So the allowed centres form an area that is the common part of discs with radius r around the plants. This area is not empty, and with at least two different plants, it has a corner, where the edges of two discs meet. If you move the centre to this corner, all covered plants stay covered, and two of them lie exactly on the edge. This is one of the circles that you try. So the best number is found. The formula comes from the rule that P is inside if the squared distance to the centre is at most r². With A as the starting point, r² falls away on both sides, and only one root is left. Two numbers with signs can be compared by their squares if you keep the signs.
ways:
  - name: All groups
    time: O(2^n × n³)
    note: A group fits if all its triples fit. Good for testing with a few plants.
  - name: Pairs with an exact test
    time: O(n³)
    note: Needs no rounding.
  - name: Turn around each plant
    time: O(n² × log n)
    note: Keep one plant on the edge and turn the circle around it. Each other plant is inside for a certain part of the turn. Sort the starts and ends of these parts, and count. This is faster, but it works with angles, so be careful with equal ones.
tips:
  - For a free shape, ask where it gets stuck when you push it. This gives you the few places that count.
  - To compare a and b with their signs, compare a × |a| and b × |b|.
  - Before you trust whole numbers, work out how large they can get.
twists:
  - change: There are 2,000 plants.
    then: Use the turning circle around each plant. It needs a sorted list of angles for each one.
  - change: The sprinkler must stand on one of the plants.
    then: Then there are only n places, and you can test each one directly.
  - change: You want the smallest radius that reaches at least m plants.
    then: Search for the radius by halving, and count for each guess.
practice:
  name: Maximum Number of Darts Inside of a Circular Dartboard
  url: https://leetcode.com/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/
bug:
  hints:
    - In the samples, there are always two plants that can be reached together.
    - There is only one plant in the garden. Which pairs does the code look at?
  broken: 'let most = 0'
  fixed: 'let most = 1'
  why: The code only looks at circles with two plants on the edge. If no two plants are close enough, there are none. But one plant can always be reached.
---
A garden has `n` plants, and you know the place of each one on a map. You have a single sprinkler. It gives water to everything that is at most `r` away from it.

You can put the sprinkler anywhere, also on a place whose numbers are not whole. A plant exactly on the edge of the circle still gets water.

How many plants can get water at the same time?

## Input

The first line has `n` and `r`. Each of the next `n` lines has two numbers `x` and `y`, the place of a plant. No two plants are in the same place.

## Output

Print the largest number of plants that the sprinkler can reach.

## Limits

- `1 ≤ n ≤ 150`
- `1 ≤ r ≤ 200`
- `-100 ≤ x, y ≤ 100`
