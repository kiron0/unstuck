---
title: The same stars in two photos
level: hard
topic: geometry
added: 2027-01-02T15:18:00+06:00
summary: Can one photo of stars be turned and moved so that it fits the other one? In how many ways?
time: 1
memory: 256
samples: 2
notes:
  - Both photos show a line with two stars and the length 5. You can lay star 1 on either end of the other line, so there are 2 ways.
  - In the first photo, the distances between neighbours are 1 and 2. In the second one, they are 1 and 4, so there is no way.
hints:
  - Take two stars of the first photo. Suppose you know where both of them lie in the second photo. How free is the photo then?
  - So try all places for these two stars. Which places are impossible at once?
  - For a good pair of places, compute where each other star would lie. How can you turn a point without angles and without rounding?
quiz:
  options: [hashing, backtracking, number-theory]
  tell: >-
    Points are turned and moved in the plane. Two fixed points decide the whole movement, and exact products of arrows replace angles.
thinking:
  limits: >-
    There are at most 100 stars, so there are about 10,000 ordered pairs of them. Each pair can be tested with 100 steps. Angles with rounded numbers could give wrong answers.
  slow: >-
    Try each way to give the stars of the first photo to those of the second one, and compare all distances and turns.
  pattern: >-
    A movement is fixed as soon as you know where two stars go. So you only have to try pairs and not whole orders.
  build: >-
    Take the first two stars of the first photo, and let u be the arrow from one to the other. For each ordered pair of stars in the second photo, let v be the arrow between them. If v is not as long as u, skip it. Otherwise, the turn from u to v is known. For each star, take its arrow from the first star. Turn it with the same turn, by products of the numbers of the arrows, and divide by the squared length of u. If the result is not whole, or there is no star at this place, the pair is wrong. If all stars fit, count one way.
  corners: >-
    A mirrored photo does not count, because you cannot turn it over. The sizes must be the same, so the distance check is needed. Compare squared lengths, because they are whole numbers. A picture that looks the same after a turn has more than one way.
complexity:
  time: O(n³)
  space: O(n)
  why: There are about n × n pairs, and each of them tests at most n stars.
method:
  name: Fix two points, then check the rest
  spot:
    - Two sets of points may be the same shape
    - Turning and moving are allowed
    - Exact answers are needed
  steps:
    - Choose two points of the first set.
    - Try all equally long pairs in the second set.
    - Turn all other arrows in the same way.
    - Look up each result.
  why: >-
    Suppose there is a good movement. It sends the first two stars to two stars of the second photo, and the distance stays the same. So this pair is among the tested ones. The other way round, if you know where two different points go, there is only one turn and one shift that do this. So each tested pair belongs to exactly one movement, and different pairs belong to different movements. This is why the number of good pairs is the number of ways. For the turn, think of an arrow as one number with two parts, as in the complex numbers. The turn from u to v is the number v divided by u. To divide, multiply with the mirrored u and divide by the squared length of u. All these steps use only whole numbers, and the last division must come out even, because stars have whole coordinates.
ways:
  - name: All orders of the stars
    time: O(n! × n)
    note: Good for testing with about 6 stars.
  - name: All pairs
    time: O(n³)
    note: Most pairs fail after one or two stars, so it is much faster in practice.
  - name: Around the middle
    time: O(n × log(n))
    note: The average of all stars must fit too. Sort the stars by their direction from there, and compare both lists of angles and distances as texts on a ring.
tips:
  - Two points fix a turn and a shift. Three points also fix a mirror.
  - Compare squared distances to stay with whole numbers.
  - Use products of arrows in place of angles. Then there is no rounding.
twists:
  - change: The photos may also have a different size.
    then: Leave out the distance check. The same products also make the arrows longer or shorter.
  - change: A photo may also be turned over.
    then: Mirror the first photo and count again. If the stars all lie on one line, take care not to count the same way twice.
  - change: The second photo has more stars than the first one.
    then: The same check still works, because each star of the first photo only has to find a place.
practice:
  name: Congruence Points
  url: https://atcoder.jp/contests/abc207/tasks/abc207_d
bug:
  hints:
    - In the samples, no photo is a larger copy of the other one.
    - Make each number of a triangle twice as large. Is it still the same photo?
  broken: 'if (i === j) continue'
  fixed: 'if (i === j || vx * vx + vy * vy !== length) continue'
  why: Turning and moving never change a distance. The broken line also accepts a photo that is larger or smaller.
---
You have two photos of the sky, and each one shows `n` stars. On both photos, the place of each star is given by two whole numbers.

You want to lay the first photo on the second one so that all stars fit exactly, star on star. You can move the photo and turn it by any angle. But you cannot turn it over, and you cannot make it larger or smaller.

In how many different ways is this possible? Two ways are different if at least one star of the first photo lies on a different star of the second photo.

## Input

The first line has `n`. Then `n` lines follow with `x` and `y`, the stars of the first photo. After that, `n` more lines follow for the second photo.

## Output

Print the number of ways. If it is not possible, print 0.

## Limits

- `2 ≤ n ≤ 100`
- `x` and `y` are from `-10,000` to `10,000`
- inside of a photo, all stars are at different places
