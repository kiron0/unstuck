---
title: An album that only goes up
level: medium
topic: fenwick-trees
added: 2027-01-02T11:12:00+06:00
summary: Choose photos in their order so that the height always rises. How many choices are there?
time: 2
memory: 256
samples: 2
notes:
  - There are 3 albums with one photo, and two with two photos. These two are 200 and 300, and 100 and 300.
  - The heights only fall, so an album can have just one photo.
hints:
  - Sort all albums by their last photo. Suppose you know for each earlier photo how many albums end with it. How many albums end with the next photo?
  - You need the sum over all earlier photos that are lower. How long does it take to add them up one by one?
  - Keep one number for each height, in the order of the heights. Then you need the sum of a beginning of this row, and one number of the row changes each time. Which structure does both fast?
quiz:
  options: [dynamic-programming, binary-search, stacks]
  tell: >-
    For each item, you need the sum over all earlier items with a smaller value. The sums of beginnings and the changes come in turn.
thinking:
  limits: >-
    There are up to 200,000 photos. If you look at all earlier photos each time, these are about 20,000,000,000 steps. So each photo may only cost a few steps.
  slow: >-
    For each photo, go through all earlier photos that are lower, and add up their numbers of albums.
  pattern: >-
    An album is an earlier album with one more photo, or a single photo. Only the height of its last photo matters for what can follow.
  build: >-
    Replace the heights by their ranks, so that the smallest height has rank 1. Keep a Fenwick tree over the ranks, which holds the number of albums that end with each height. For each photo, take the sum over all smaller ranks and add 1 for the album with only this photo. Add the result at the rank of this photo, and also to the total.
  corners: >-
    The height must really rise, so equal heights can never follow each other. Two photos with the same height are still different photos, so both count. Use the remainder after each addition.
complexity:
  time: O(n × log(n))
  space: O(n)
  why: Sorting takes this time, and each photo needs one sum and one change in the tree.
method:
  name: Sum over smaller values with a Fenwick tree
  spot:
    - Count choices that rise
    - Each item continues all earlier smaller ones
    - Values are large, but only their order matters
  steps:
    - Replace the values by ranks.
    - Ask for the sum of all smaller ranks.
    - Add 1 for the item alone.
    - Store the result at its rank.
  why: >-
    Every album has exactly one last photo, so if we count the albums for each last photo and add them up, nothing is counted twice. Take an album with at least two photos that ends with photo i. Without this photo, it is an album that ends with an earlier and lower photo. The other way round, each such album can be continued with photo i. So the number for photo i is 1 plus the sum for all earlier lower photos. When photo i comes, the tree holds exactly the earlier photos, and the sum over the smaller ranks picks exactly the lower ones.
ways:
  - name: All earlier photos
    time: O(n²)
    note: Two loops. Good for testing.
  - name: Fenwick tree over the ranks
    time: O(n × log(n))
    note: Short code, and very fast.
  - name: Split in halves
    time: O(n × log(n))
    note: Count the left half first, pass its sums on to the right half in sorted order, and then count the right half.
tips:
  - To count choices, sort them by their last item.
  - If only the order of the values matters, replace them by ranks from 1 to n.
  - A strict rule means the sum up to rank - 1. If equal values are allowed, it is the sum up to rank.
twists:
  - change: The heights may also stay the same.
    then: Take the sum up to the own rank and not only below it.
  - change: The album must have exactly k photos.
    then: Use one tree for each length, and go from length j - 1 to length j.
  - change: Albums with the same heights count only once.
    then: For each height, replace the old number by the new one and do not add them. The new number already contains all old albums.
practice:
  name: Increasing Subsequence II
  url: https://cses.fi/problemset/task/1748
bug:
  hints:
    - In the samples, all heights are different.
    - Try two photos with the same height. How many albums are there?
  broken: 'const ending = (1 + sumUpTo(rank)) % mod'
  fixed: 'const ending = (1 + sumUpTo(rank - 1)) % mod'
  why: The height must really rise from photo to photo. The broken line also lets a photo follow another one with the same height.
---
On a hike, you took `n` photos, one after the other. For each photo, you know how high above the sea you were.

Now you make an album from some of the photos, at least one. The photos must stay in the order in which you took them. And from each photo to the next one in the album, the height must go up.

How many different albums are possible? Two albums are different if they do not use exactly the same photos.

## Input

The first line has `n`. The second line has the `n` heights.

## Output

The number can be very large. Print its remainder when you divide it by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 200,000`
- each height is from `1` to `1,000,000,000`
