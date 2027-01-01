---
title: Gifts on one-way lanes
level: hard
topic: graphs
added: 2027-01-01T06:22:00+06:00
summary: Walk along one-way roads, as long as you like, and collect each place once. What is the largest possible sum?
time: 3
memory: 256
samples: 2
notes:
  - Start at square 1. You can go around 1, 2 and 3, and then on to 4. This gives 3 + 1 + 4 + 2 = 10.
  - There are no lanes, so you get only one gift.
hints:
  - Look at a group of squares in which you can get from each one to each other one. What happens if your walk reaches one of them?
  - You can collect the whole group, because gifts are never negative and you can walk in circles. So treat each such group as one large square. What does the new map look like?
  - In the new map, there are no circles. The best sum from a group is its own sum plus the best one of all groups that its lanes lead to. Compute the groups from the back to the front.
quiz:
  options: [shortest-paths, dynamic-programming, union-find]
  tell: >-
    One-way roads with circles make every order impossible. First shrink everything that lies on common circles, and then a clear order remains.
thinking:
  limits: >-
    There are up to 200,000 squares and 300,000 lanes. A search from each square would take far too long. And a recursion along 200,000 squares can break the program.
  slow: >-
    Search over pairs of the current square and the set of squares that were visited. This works for about ten squares.
  pattern: >-
    Two things are mixed here. Within a group that is strongly connected, everything can be collected. Between the groups, you can never come back, so it is a question of the best way through a map without circles.
  build: >-
    Use the method of Tarjan. It walks deep into the map, and gives each square a number and the lowest number that it can get back to. When a square cannot get back behind itself, everything above it on the stack is one group. The groups are finished from the back to the front. So all groups that can be reached from the new one already have their best sum. Add up the group, and add the largest best sum of a group that one of its lanes leads to.
  corners: >-
    A square without lanes is a group of its own. You may start anywhere, so take the largest result of all groups. A lane can appear twice. The sum can be up to 200,000,000,000,000.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: The walk visits each square and each lane once, and each lane is looked at once more for the best sum.
method:
  name: Shrink the circles, then go from the back
  spot:
    - One-way connections with circles
    - Places can be visited again, but count only once
    - Start and end are free
  steps:
    - Find the strongly connected groups.
    - Add up each group.
    - Order the groups so that lanes lead only forwards.
    - Compute the best sum for each group from the back.
  why: >-
    If a walk enters a group, it can visit all squares of this group and still leave it at any place. This costs nothing and can only add gifts. So there is a best walk that collects each group it touches completely. In the map of the groups, there is no circle, because all groups on a circle would be one single group. So a walk visits a row of groups and never comes back. For such a row, the best sum from one group is its own sum plus the best sum of one next group, or nothing. The method of Tarjan finishes a group only after all groups that it leads to, so these values are ready when they are needed.
ways:
  - name: Places and sets
    time: O(2^n × m)
    note: Good for testing with a few squares.
  - name: Two walks
    time: O(n + m)
    note: The method of Kosaraju. The first walk writes down the order in which the squares are finished. The second one goes backwards along the lanes and finds the groups.
  - name: One walk
    time: O(n + m)
    note: The method of Tarjan. It finds the groups in just the order that you need here.
tips:
  - In a map with one-way roads, always ask first whether circles are possible. Without them, everything can be done in order.
  - Write the walk with your own stack if it can get 200,000 levels deep.
  - A walk can follow only one lane. So take the largest next value, and never the sum of them.
twists:
  - change: Some gifts are negative, and you must take each gift you pass.
    then: Then it may be bad to visit a whole group, and the problem gets very hard. With no circles, it is still easy.
  - change: You start at square 1.
    then: Print the best sum of the group of square 1. Nothing else changes.
  - change: You may use one lane against its direction.
    then: Compute the best sum that ends in each group, and the best one that starts there. Then try each lane as the special one.
practice:
  name: Coin Collector
  url: https://cses.fi/problemset/task/1686
bug:
  hints:
    - In the samples, no group has lanes to two different groups.
    - From square 1, one lane leads to square 2 and another one to square 3. Can one walk visit both?
  broken: 'ahead += best[group[other]]'
  fixed: 'ahead = Math.max(ahead, best[group[other]])'
  why: A walk can go on in only one direction. The broken line adds up the sums of all directions.
---
An old town has `n` squares and `m` lanes between them. The lanes are so narrow that you can walk along each of them in only one direction.

Today is a festival. At each square, somebody gives you a gift, and you know what it is worth. If you come to the same square again, you get nothing more.

You can start at any square, walk along as many lanes as you like, and stop at any square. You may use squares and lanes more than once.

What is the largest possible worth of all your gifts?

## Input

The first line has `n` and `m`. The second line has `n` numbers, the worth of the gifts at the squares `1` to `n`. Each of the next `m` lines has two different numbers `a` and `b` for a lane from square `a` to square `b`.

## Output

Print the largest possible sum.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ m ≤ 300,000`
- each gift is worth from `1` to `1,000,000,000`
