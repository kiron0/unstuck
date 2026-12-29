---
title: The last twig
level: hard
topic: games
added: 2026-12-29T20:17:00+06:00
summary: Two players cut a bush, and each cut takes away everything above it. How many first cuts win the game?
time: 2
memory: 256
samples: 2
notes:
  - From the ground, there is one single piece and two branches with two pieces each. Only the cut of the single piece wins. After it, you can copy each cut on the other branch.
  - The branches have one, two and three pieces. Whatever you cut, the other player has a good answer.
hints:
  - First think of branches without any forks. Then each branch is like a pile of stones. What does a cut do to such a pile?
  - Such piles are the game of Nim, with the XOR of all sizes. Now two branches grow out of the same point, somewhere above the ground. To which single branch are they equal?
  - Give each point a value, which is the XOR of (value of the child + 1) for all of its children. The first player loses if the ground has the value 0. To count the winning cuts, go back from the ground, and work out for each branch which value it would need.
quiz:
  options: [greedy, shortest-paths, queues]
  tell: >-
    Two players move in turn on the same thing, and the one without a move loses. The branches do not touch each other, so their values can be joined with XOR.
thinking:
  limits: >-
    There are up to 100,000 points. A walk through the whole bush for each possible first cut would take 10 billion steps.
  slow: >-
    Try all cuts for both players, and remember the result for each shape. Even 30 points have far too many shapes.
  pattern: >-
    Games without a common part can be handled on their own and joined with XOR. At a fork, all branches are such games. What is left is the piece below the fork, and it adds exactly 1.
  build: >-
    Go through the points from the top to the ground. The value of a point is the XOR of (value + 1) over all of its children. Then go from the ground to the top with a goal for each point, which is the value that it should have after the cut. The ground has the goal 0. For a child, find the number that its branch must add so that the goal is reached. If this number is 0, then the cut right below the child wins. Otherwise, the child gets this number minus 1 as its goal.
  corners: >-
    The two ends of a piece can be given in any order, so find out first which end is closer to the ground. A bush with one point has no cuts, and the answer is 0. If the ground already has the value 0, no cut wins, and the walk finds none on its own. A long bush without forks is too deep for recursion.
complexity:
  time: O(n)
  space: O(n)
  why: Each point is visited once on the way down and at most once on the way up.
method:
  name: Values of a tree game
  spot:
    - Two players take parts of a tree away
    - The last move wins, and both have the same moves
    - Branches at a fork do not touch each other
  steps:
    - Give a value to a point without children, which is 0 here.
    - Add 1 for the piece below a branch, and join all branches with XOR.
    - A total value of 0 is lost for the player to move.
    - To find winning moves, pass the needed value from the ground upwards.
  why: >-
    Take a branch with one piece at the ground and a bush with the value g on top. One move cuts the lowest piece, and the value 0 is left. All other moves change the bush on top into one with another value h. If the rule holds for smaller bushes, the branch then has the value h + 1. From g, you can reach all values below g, but never g itself. So the branch can reach 0 and all values from 1 to g, but never g + 1. That is why its own value is g + 1.
ways:
  - name: Try all games
    time: O(2ⁿ × n)
    note: For checking, up to about 12 points.
  - name: Try each first cut with new values
    time: O(n²)
    note: After a cut, only the points between it and the ground change.
  - name: Values downwards, goals upwards
    time: O(n)
    note: Finds all winning cuts in two walks.
tips:
  - Check the rule with a bush without forks. Its value must be the number of its pieces.
  - The value of a point is never larger than the number of pieces above it. This is a good test for your code.
  - For the walk without recursion, save the points in the order of a search from the ground. Then read the list backwards.
twists:
  - change: Each piece has a colour, and each player may only cut one of the two colours.
    then: The players have different moves now, so these values do not work. Such games need other numbers, which can also be fractions.
  - change: There are several bushes next to each other.
    then: Join the values of all grounds with XOR. The goal of each bush is the XOR of all others.
  - change: The player who makes the last cut loses.
    then: The simple rule for the values breaks. Look at small bushes first, and do not trust the old proof.
practice:
  name: Game on Tree
  url: https://atcoder.jp/contests/agc017/tasks/agc017_d
bug:
  hints:
    - In the samples, no winning cut is higher than the first piece above the ground.
    - A branch must add the number 3. The lowest piece of the branch adds 1. What is left for the rest?
  broken: 'goal[child] = needed'
  fixed: 'goal[child] = needed - 1'
  why: The broken line forgets the piece below the child. This piece adds 1 to the branch, so the rest above it must have a value that is smaller by one.
---
A bush has `n` points, and `n - 1` pieces of wood connect them. Point `1` is at the ground. There is exactly one way from the ground to each point.

Two players cut in turn. For a cut, a player chooses one piece that is still there. This piece falls down, together with everything that is no longer connected to the ground. The player who cannot cut anything loses.

You go first, and both of you play as well as possible. With how many different first cuts can you win?

## Input

The first line has `n`. Each of the next `n - 1` lines has the two points at the ends of a piece.

## Output

Print the number of first cuts with which you win. If you lose in any case, print `0`.

## Limits

- `1 ≤ n ≤ 100,000`
