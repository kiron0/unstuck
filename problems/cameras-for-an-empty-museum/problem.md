---
title: Cameras for an empty museum
level: hard
topic: matching
added: 2027-01-02T09:14:00+06:00
summary: A camera looks in one direction until the next wall. How few cameras can see every free square?
time: 2
memory: 256
samples: 2
notes:
  - One camera looks along the first row, and one looks along the last row. The third one looks down the first column and sees the square between them.
  - There is no free square, so no camera is needed.
hints:
  - Where should a camera stand so that it sees as much as possible? Which squares does it see then?
  - So a camera stands for a stretch of free squares in a row or in a column, from wall to wall. Each free square is in exactly two such stretches. What must be true for these two?
  - Draw a network with the stretches as points, and a link for each free square. You look for the fewest points that touch every link. Which famous number is equal to this, if the points have two sides?
quiz:
  options: [network-flow, greedy, graphs]
  tell: >-
    Each square joins one row stretch with one column stretch. The fewest stretches that touch all squares are as many as the largest set of pairs.
thinking:
  limits: >-
    A grid has up to 10,000 squares. Each square can hold a camera in four directions, so trying sets of cameras is hopeless. But there are at most 10,000 stretches with 10,000 links.
  slow: >-
    Try sets of cameras, from small to large, until every free square is seen.
  pattern: >-
    Each square must be seen from its row or from its column. This is a choice of points in a network with two sides, and it can be turned into a question about pairs.
  build: >-
    Give each stretch in a row a number, and begin a new one after each wall. Do the same for the columns. Each free square links its row stretch with its column stretch. Now find the largest set of links that share no point. For each row stretch without a partner, search for a column stretch that is free or whose partner can move to another one. The number of pairs at the end is the answer.
  corners: >-
    A wall splits a row into separate stretches. A single free square between walls is a stretch too. If there is no free square, the answer is 0. One camera at the end of a stretch sees all of it, also its own square.
complexity:
  time: O(s × √s)
  space: O(s)
  why: With s free squares, searching in rounds needs few rounds in practice. Even one search for each stretch is fast enough here.
method:
  name: Stretches as points, squares as links
  spot:
    - Each square is handled by its row or its column
    - Walls cut rows and columns into stretches
    - The fewest lines that cover everything
  steps:
    - Number the stretches in both directions.
    - Link them at each free square.
    - Find the largest set of pairs.
    - This number is the answer.
  why: >-
    A camera at the end of a stretch sees the whole stretch, and no camera sees more than one stretch. So we can say that each camera stands for a stretch. A free square is seen exactly if its row stretch or its column stretch has a camera. So we need the fewest points that touch every link. If there is a set of links without a common point, each of these links needs its own point, so we need at least as many cameras as the largest such set has links. A theorem by Dénes Kőnig says that in a network with two sides, this many points are always enough. So both numbers are equal, and the largest set of pairs gives the answer.
ways:
  - name: Try sets of stretches
    time: far too much
    note: For grids with about 12 squares. Good for testing.
  - name: One search for each stretch
    time: O(s²)
    note: The classic way with chains of partners. Fast in practice, because most stretches find a partner at once.
  - name: Searching in rounds
    time: O(s × √s)
    note: In each round, every stretch without a partner searches once, and squares are not visited twice.
tips:
  - If each item must be handled by one of two lines, think of a network with the lines as points.
  - Walls only change which stretch a square belongs to. Number the stretches first, and the rest is the same as without walls.
  - Fewest points that touch all links and largest set of pairs are the same number, but only in a network with two sides.
twists:
  - change: A camera sees in all four directions.
    then: Then each camera stands for a row stretch and a column stretch at once. This is a different and much harder question.
  - change: You want to know where the cameras stand.
    then: Start from the row stretches without a partner and walk along the chains. The row stretches that are not reached and the column stretches that are reached get a camera.
  - change: Cameras in rows are more expensive than cameras in columns.
    then: Use a network with a flow. The price of a stretch is the room of its link to the start or to the goal.
practice:
  name: Security Camera 3
  url: https://atcoder.jp/contests/abc274/tasks/abc274_g
bug:
  hints:
    - In the samples, no wall stands between two free squares of the same row.
    - Try a single row with a free square, a wall and another free square. Can one camera see both?
  broken: 'if (column === 0) across++'
  fixed: 'if (column === 0 || grid[row][column - 1] === "#") across++'
  why: A camera cannot look through a wall, so a new stretch begins after each wall. The broken line has only one stretch for each row.
---
A museum is a grid with `h` rows and `w` columns. Each square is free or has a wall.

You can put cameras on free squares. Each camera looks in one of four directions, which are up, down, left and right. It sees its own square and all free squares in this direction, up to the next wall or to the end of the grid. More than one camera can stand on the same square.

At night, every free square must be seen by at least one camera. How many cameras do you need at least?

## Input

The first line has `h` and `w`. Then `h` lines follow with `w` characters each. `.` is a free square, and `#` is a wall.

## Output

Print the smallest number of cameras.

## Limits

- `1 ≤ h, w ≤ 100`
