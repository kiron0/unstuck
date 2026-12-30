---
title: One photo from the hill
level: hard
topic: geometry
added: 2026-12-30T08:20:00+06:00
summary: Your camera sees a quarter of the way around you. Turn it so that as many church towers as possible are in the photo.
time: 2
memory: 256
samples: 2
notes:
  - If you begin at the tower at 4 1, the towers at 3 2 and 1 3 are in the photo as well. The one at -2 5 is a little too far to the left then.
  - The two towers are in opposite directions.
hints:
  - The distance of a tower does not matter, only its direction. If you turn the camera slowly, when does the number of towers in the photo change?
  - It only changes when a tower comes in or goes out. So it is enough to try the views that begin exactly at a tower.
  - Sort the towers by their direction. For the view that begins at tower i, all towers in it come right after i in this order. When you go on to the next i, the last one in view only moves forward.
quiz:
  options: [dynamic-programming, heaps, union-find]
  tell: >-
    Only directions from one point matter here, and whether an angle is smaller or larger than a right angle.
thinking:
  limits: >-
    There are up to 100,000 towers. Testing each one as the start and counting all others takes ten billion steps.
  slow: >-
    For each tower, turn the camera so that the tower is at the right edge of the photo, and count all towers that are in it.
  pattern: >-
    In the order of directions, a photo is always a row of towers without gaps. The start and the end of this row only move forward while the camera turns.
  build: >-
    Sort the towers by direction, first the upper half, then the lower half, and within a half by which one is further to the left. Then let two fingers go around the circle. For each start, move the end forward as long as the angle to the start is at most a right angle. The number of towers between the fingers is the size of the photo. Behind the last tower, go on with the first one.
  corners: >-
    A photo can cross the direction where the sorted list begins, so the end must be able to go around. Both edges belong to the photo, so an angle of exactly 90 degrees is fine. Several towers can stand in the same direction. All towers may be in one photo, so the end must stop after one full round.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes the most time. After that, each finger goes around the circle at most twice.
method:
  name: Turn around with two fingers
  spot:
    - A fixed angle turns around a point
    - Count the points inside, as many as possible
    - The distance does not matter
  steps:
    - Sort the points by direction.
    - Put the start of the view on each point in turn.
    - Move the end forward while the angle is small enough.
    - Go on from the last point to the first one.
  why: >-
    Take the best photo and turn the camera to the left until its right edge meets the first tower. No tower gets lost by this, and new ones may only come in at the left. So there is a best photo that begins at a tower, and we try all of these. For each start, the towers in view are the next ones in the order of directions, up to the first one that is too far. If the start moves on, no tower that was in view gets too far to the left by this. So the end never has to go back.
ways:
  - name: Try each tower as the start
    time: O(n²)
    note: Good for a few thousand towers, and no sorting is needed.
  - name: Angles as decimal numbers
    time: O(n log n)
    note: Compute the angle of each tower, sort, and add the list once more with a full turn. Short, but an angle of exactly 90 degrees can be missed by a tiny error.
  - name: Sort and compare with whole numbers
    time: O(n log n)
    note: Two products tell you the side and whether the angle is larger than 90 degrees. Nothing is rounded.
tips:
  - For two directions a and b, ax × by - ay × bx is positive if b is to the left of a. And ax × bx + ay × by is positive if the angle between them is smaller than 90 degrees.
  - Use whole numbers as long as you can. With them, a right angle is really a right angle.
  - For things on a circle, count the places up to 2 × n and use the remainder.
twists:
  - change: The camera sees half of the way around you.
    then: Then only the side counts. A tower is in view if it is to the left of the start or in exactly the same direction, or in the opposite one.
  - change: The angle of the camera is any number, like 37 degrees.
    then: Whole numbers are not enough. Use decimal angles and allow a tiny error.
  - change: A tower hides all others behind it.
    then: Keep only the nearest tower in each direction, and then do the same.
practice:
  name: Maximum Number of Visible Points
  url: https://leetcode.com/problems/maximum-number-of-visible-points/
bug:
  hints:
    - In the samples, the best photo does not cross the direction to the right, where the sorted list begins.
    - One tower is a little above this direction and another one a little below it. Can the program put them into one photo?
  broken: 'while (to < n && inView(towers[from], towers[to % n])) to++'
  fixed: 'while (to < from + n && inView(towers[from], towers[to % n])) to++'
  why: The broken line stops at the end of the sorted list. But the directions form a circle, and after the last tower comes the first one again.
---
You stand on a hill in the middle of a wide plain. Around you, there are `n` church towers. On your map, the hill is at the place `0 0`, and each tower has a place with two coordinates.

Your camera takes photos that show exactly a quarter of the full circle around you, so 90 degrees. You can turn it in any direction. A tower is also in the photo if it is exactly on the left or right edge. The air is so clear that the distance does not matter, and the towers are so thin that none of them hides another one.

How many towers can be in one photo at most?

## Input

The first line has `n`. Each of the next `n` lines has the coordinates of a tower.

## Output

Print the largest number of towers in one photo.

## Limits

- `1 ≤ n ≤ 100,000`
- all coordinates are from `-1,000,000` to `1,000,000`
- all towers are at different places, and none is on the hill
