---
title: As close as they ever get
level: hard
topic: fenwick-trees
added: 2027-01-02T19:16:00+06:00
summary: Ducks swim along a canal with their own speeds. Add up the smallest distance of each pair, for all times.
time: 2
memory: 256
samples: 2
notes:
  - Ducks 1 and 2 begin 3 apart and never come closer. Duck 4 stays away from the others, with the distances 8, 11 and 2. Duck 3 is caught by the ducks 1 and 2. The sum is 3 + 8 + 11 + 2 = 24.
  - The first duck swims faster and catches the second one.
hints:
  - Take two ducks. In which case do they meet at some time? And when are they closest in the other case?
  - So a pair counts only if the duck behind is not faster than the duck in front. What does such a pair add to the sum?
  - Go through the ducks from the back to the front. For each duck, you need two facts about all ducks behind it that are not faster. Which ones, and how do you get them quickly?
quiz:
  options: [prefix-sums, two-pointers, geometry]
  tell: >-
    For each item, you need the count and the sum of earlier items with a small enough second value, while items are added.
thinking:
  limits: >-
    With 200,000 ducks, there are about 20,000,000,000 pairs. So each duck may cost only a few steps. The sum can be about 2,000,000,000,000,000,000, which needs a very large type.
  slow: >-
    Go through all pairs, and add their distance if they never meet.
  pattern: >-
    Time is not really important. A pair either meets and adds 0, or it never comes closer than at the beginning.
  build: >-
    Sort the ducks by their place. Give each speed its rank among all different speeds. Now go from the smallest place to the largest one. For a duck at place x, ask how many of the earlier ducks have a speed that is not larger, and what the sum of their places is. This duck adds count times x minus the sum. Both facts come from Fenwick trees over the ranks. Then put the duck itself into the trees.
  corners: >-
    Ducks with the same speed never meet, and their distance stays the same, so they count. Speeds can be negative, and ranks solve this problem. The ducks are not given in the order of their places.
complexity:
  time: O(n × log(n))
  space: O(n)
  why: Sorting and two small walks through the trees for each duck.
method:
  name: Sort by place, count by speed
  spot:
    - A sum over all pairs
    - Each pair counts under two conditions
    - The value of a pair is a difference
  steps:
    - Find out when a pair counts.
    - Sort by the first condition.
    - Use a tree for the second one.
    - Keep a count and a sum for each duck.
  why: >-
    Let duck A begin behind duck B. If A is faster, the distance gets smaller all the time and is 0 at some moment, so the pair adds 0. If A is not faster, the distance never gets smaller, so the smallest one is the distance at the beginning. So the sum is over all pairs where the one behind is not faster, and each adds the place of B minus the place of A. Fix B. Then these differences add up to the number of such ducks times the place of B, minus the sum of their places. Because of the sorting, exactly the ducks behind B are in the trees when B comes. The ranks keep the order of the speeds, so the first ranks up to the rank of B are exactly the speeds that are not larger.
ways:
  - name: All pairs
    time: O(n²)
    note: Good for testing.
  - name: Fenwick trees
    time: O(n × log(n))
    note: One tree for the count and one for the sum.
  - name: Merge sort
    time: O(n × log(n))
    note: Sort by place, then sort by speed with merging. In each merge, count what the left half adds to the right half.
tips:
  - Before you think about time, ask for each pair what can happen at all.
  - A sum of differences is a count times one value minus a sum of the others.
  - Large or negative values can be replaced by their ranks, if only their order matters.
twists:
  - change: You want to know how many pairs meet.
    then: Count pairs where the one behind is really faster. Only the count is needed.
  - change: The ducks begin to swim one hour ago and not now.
    then: Then pairs may have met before. Compute the places at the beginning first.
  - change: The ducks swim only for t hours.
    then: Now a pair with a faster duck behind may not meet in time, so the distance at the end matters too. Sort by the places at the end as well.
practice:
  name: Moving Points
  url: https://codeforces.com/problemset/problem/1311/F
bug:
  hints:
    - In the samples, all speeds are different.
    - Let two ducks swim with the same speed, 5 apart. What is their smallest distance?
  broken: 'const slowEnough = rank.get(speed)! - 1'
  fixed: 'const slowEnough = rank.get(speed)!'
  why: Ducks with the same speed keep their distance for all times, so they must count. The broken line looks only at ducks that are really slower.
---
Along a straight canal that never ends, `n` ducks swim. At the beginning, duck `i` is at the place `x`, and no two ducks are at the same place. From then on, each duck swims with its own speed `v` for all times. If `v` is negative, it swims in the other direction. Ducks can pass each other.

For each pair of ducks, look at the smallest distance that they ever have, from the beginning on. If they meet, this is 0.

What is the sum of these smallest distances over all pairs?

## Input

The first line has `n`. The second line has the `n` places. The third line has the `n` speeds.

## Output

Print the sum.

## Limits

- `1 ≤ n ≤ 200,000`
- the places are different, and they are from `1` to `100,000,000`
- the speeds are from `-100,000,000` to `100,000,000`
