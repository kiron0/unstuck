---
title: Stars in a line
level: medium
topic: geometry
added: 2026-12-29T18:17:00+06:00
summary: You have a map of the stars in the night sky. How many of them can lie on one straight line, and on how many such lines?
time: 3
memory: 256
samples: 2
notes:
  - The stars 1, 2 and 4 lie on one line. No other line has three stars.
  - No three stars lie on a line, so each pair makes a line of its own.
hints:
  - Two stars already fix a line. If you test for each pair which other stars lie on it, that is too slow. What if you fix only one star?
  - Look from one star to all others. Two of them lie on the same line through your star exactly when they lie in the same or in the opposite direction.
  - Give each direction a clear name. Divide both differences by their greatest common divisor, and turn opposite directions into the same one. Then count the names in a map. To count each line only once, look only at stars that come later in the list.
quiz:
  options: [fast-powers, tries, greedy]
  tell: >-
    Points on a map and straight lines through them. The rest is only counting equal directions.
thinking:
  limits: >-
    1,000 stars make about 500,000 pairs. Each pair can be handled once, but there are 166 million groups of three.
  slow: >-
    For each pair, go through all other stars and test if they lie on the same line. This takes about 500 million tests.
  pattern: >-
    To find equal things quickly, give them a name and count the names. A direction has a clear name if you shorten it completely, like a fraction, and choose one of the two signs.
  build: >-
    Go through the stars. For each one, make an empty map. For each later star, take the differences in both coordinates, shorten them, and fix the sign. Count how often each direction appears. A direction with c stars means a line with c + 1 stars from here on. Keep the largest number, and count how often it is reached.
  corners: >-
    Do not divide to get a slope, because rounding makes different lines equal, and a vertical line has no slope. Opposite directions belong to the same line, also for vertical and flat lines. A line with the most stars is reached from its first star only, so it is counted once.
complexity:
  time: O(n² log c)
  space: O(n)
  why: Here c is the size of the coordinates. Each pair needs one greatest common divisor and one step in a map.
method:
  name: Count directions from each point
  spot:
    - Points on one line, or lines with the same slope
    - Each pair of points can be looked at once
    - Exact answers are needed, so rounding is not allowed
  steps:
    - Fix one point, and look at all later ones.
    - Shorten each difference with the greatest common divisor.
    - Choose one sign for opposite directions.
    - Count equal directions in a map, and keep the best.
  why: >-
    Take a line with the most stars, and the star on it that comes first in the list. All other stars of the line come later, and they all get the same shortened direction. So this star finds the whole line. From any later star of the line, the first one is missing, so the number is smaller. Another line through the first star has another direction. That is why each best line is found exactly once.
ways:
  - name: Each group of three
    time: O(n³)
    note: Up to about 300 stars. With whole numbers, it is safe.
  - name: Sort the directions from each star
    time: O(n² log n)
    note: Compare two directions with a product in place of a map.
  - name: Count directions from each star
    time: O(n² log c)
    note: The usual way.
tips:
  - Use a pair of whole numbers as the name of a direction, and never a decimal number.
  - Put both numbers into one key, such as dx × 100,000,000 + dy. That is much faster than a text.
  - Test stars that lie exactly above each other, and stars at the same height. Most mistakes with signs show up there.
twists:
  - change: Two stars can have the same place on the map.
    then: Count the stars with difference 0 on their own, and add them to each direction.
  - change: How many triangles can you draw with three of the stars?
    then: Take all groups of three, and subtract those on one line. A direction with c later stars gives c × (c - 1) / 2 of them.
  - change: You only want to know if a line has at least a quarter of all stars.
    then: Pick two stars at random and test their line. After about 100 tries, you have almost surely found such a line.
practice:
  name: Max Points on a Line
  url: https://leetcode.com/problems/max-points-on-a-line/
bug:
  hints:
    - In the samples, no two stars lie exactly above each other.
    - One star is directly above you, and one is directly below you. Do they lie on the same line?
  broken: 'if (dx < 0) {'
  fixed: 'if (dx < 0 || (dx === 0 && dy < 0)) {'
  why: The broken line turns around all directions to the left. But straight up and straight down stay two different directions, although they are one line.
---
You have a map of the night sky with `n` stars. No two of them are at the same place.

Which straight line has the most stars on it? There can be several lines with this number of stars.

## Input

The first line has `n`. Each of the next `n` lines has `x` and `y` of a star.

## Output

Print the largest number of stars on one line, and the number of lines that have this many stars.

## Limits

- `2 ≤ n ≤ 1,000`
- `-10,000,000 ≤ x, y ≤ 10,000,000`
