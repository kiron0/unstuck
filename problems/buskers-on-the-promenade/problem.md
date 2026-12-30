---
title: Buskers on the promenade
level: medium
topic: binary-search
added: 2026-12-30T11:20:00+06:00
summary: Street musicians play along the sea. Place them so that the two closest ones are as far apart as possible.
time: 2
memory: 256
samples: 2
notes:
  - The places are in two groups of three, so two of the three musicians must share a group. The best distance there is 2. Places 1, 3 and 20 are the first ones that work.
  - Four musicians need all four places, and two of these are only 1 metre apart.
hints:
  - If somebody tells you a distance, can you check whether all musicians can stand at least that far apart?
  - Put the first one at the first place. Then always take the next place that is far enough from the last one. Nobody can do better than that.
  - If a distance works, each smaller one works too. If it fails, each larger one fails. So look for the largest one that works by halving the range.
quiz:
  options: [stacks, bits, trees]
  tell: >-
    The smallest distance should be as large as possible. It is hard to find it directly, but easy to check a given one, and the checks change from yes to no only once.
thinking:
  limits: >-
    There are up to 200,000 places on up to 1,000,000,000 metres. Trying each distance takes far too long, but one check needs only one walk along the places.
  slow: >-
    Try the distances 1, 2, 3 and so on. For each one, place the musicians from left to right. In the worst case, that is a billion checks.
  pattern: >-
    As large as possible for the smallest value is a sign for a search over the answer. Guess a distance, check it, and halve the range.
  build: >-
    Sort the places. The check takes the first place and then each place that is at least the distance away from the last chosen one. It works if there are at least k places. Start the search with 1 and the length of the whole stretch divided by k - 1. If the middle works, the answer is there or above, and if not, it is below. At the end, run the check once more and print the first k places.
  corners: >-
    The places are not sorted in the input. There are only k - 1 gaps between k musicians, so the upper limit is not the length divided by k. When you look for the largest value that works, round the middle up, or the loop may never end.
complexity:
  time: O(n log n + n log L)
  space: O(n)
  why: Sorting needs n log n steps. L is the length of the promenade, so there are about 30 checks with one walk each.
method:
  name: Guess the distance and check it
  spot:
    - The smallest value should be as large as possible, or the other way round
    - A given value is easy to check
    - If a value works, all smaller ones work too
  steps:
    - Find a range that surely holds the answer.
    - Write a check for one value.
    - Halve the range until one value is left.
    - Use the check once more to get the choice itself.
  why: >-
    Taking the first place that is far enough is always right. Compare it with any other choice that keeps the distance. The first musician stands at the same place or further to the left. If the first few stand at most as far right as in the other choice, the next one can also take the place from the other choice or an earlier one. So with this rule, at least as many musicians find a place, and each of them stands as far left as possible. The checks change from yes to no only once, so halving finds the border.
ways:
  - name: Try each distance
    time: O(n × L)
    note: Only good if the promenade is short.
  - name: Halve the range
    time: O(n log L)
    note: The number of checks stays small, even for huge distances.
  - name: Table over places and musicians
    time: O(k × n log n)
    note: Best smallest distance for the first places and some musicians. It is much slower, but it also works if places have other rules.
tips:
  - Write down in one sentence what low and high mean. Here, low always works, and everything above high fails.
  - The distance 1 always works, because all places are different and there are at least k of them. So there is always an answer.
  - Do not count from place to place but from the last chosen one. The places between do not matter.
twists:
  - change: The promenade is a circle around a lake.
    then: The last and the first musician are neighbours too. For each distance, try some first places and jump ahead with a table of doubled jumps.
  - change: The largest gap between neighbours should be as small as possible.
    then: Check whether k musicians are enough for a given largest gap, by always going as far as allowed.
  - change: Two musicians have a fixed place.
    then: Use the check in each part between fixed places, and keep the distance to both ends of the part.
practice:
  name: Aggressive cows
  url: https://www.spoj.com/problems/AGGRCOW/
bug:
  hints:
    - In the samples, the best distance is far below the upper limit of the search.
    - Three musicians stand at 10, 20 and 30. How many gaps are between them?
  broken: 'let high = Math.floor((places[n - 1] - places[0]) / k)'
  fixed: 'let high = Math.floor((places[n - 1] - places[0]) / (k - 1))'
  why: The broken line divides by the number of musicians and not by the number of gaps. If they can stand almost evenly, the real answer is above this limit and is never tried.
---
Along the sea, there is a long promenade. The city has marked `n` places where street musicians may play. Today, `k` of them want to play at the same time.

If two musicians stand close together, nobody can enjoy the music. So look at the two that are closest to each other. Their distance should be as large as possible.

How large can it be? And where do the musicians stand then?

## Input

The first line has `n` and `k`. The second line has the positions of the places in metres, in any order. All of them are different.

## Output

First, print the largest possible distance between the two closest musicians. On the second line, print the `k` positions from small to large. If there are several choices with this distance, take the one with the smallest first position, then with the smallest second position, and so on.

## Limits

- `2 ≤ k ≤ n ≤ 200,000`
- each position is from `0` to `1,000,000,000`
