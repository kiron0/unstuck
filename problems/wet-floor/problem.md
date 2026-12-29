---
title: Wet floor
level: medium
topic: backtracking
added: 2026-12-30T02:20:00+06:00
summary: A robot mops each square of a room exactly once. In how many ways can it get from the door to its charger?
time: 3
memory: 256
samples: 2
notes:
  - The robot has to go right first. Then it can follow the walls and mop the middle on the way back, or mop the middle early and follow the walls after that.
  - If the robot goes left, the corner on the right stays dry. If it goes right, only the charger comes next, and the left side stays dry. To go down first does not help either.
hints:
  - Let the robot try all four directions on each square, and go back if it gets stuck. Which routes count at the end?
  - Most of these routes fail early, but you only notice it much later. Look at the square that the robot has just left. What about the dry squares next to it?
  - A dry square needs one side to come in and one side to go out. If only one side is still open, and it is not the charger, this route is lost, so turn back at once.
quiz:
  options: [binary-search, heaps, prefix-sums]
  tell: >-
    You must count routes that use each square exactly once, in a very small room. There is no order that a greedy rule could use.
thinking:
  limits: >-
    The room has at most 36 squares. There are millions of ways to walk around in it without stepping on a wet square, but only few of them mop everything.
  slow: >-
    Try all directions on each square, and count the routes that end at the charger with no dry square left.
  pattern: >-
    This is a search with going back. It gets fast if you can see early that a part of the room can never be finished.
  build: >-
    Mark the square of the robot as wet, and try each dry neighbour. Before each step, look at the other dry neighbours of the square that you are leaving, because only they have lost an open side. Each of them still needs two open sides, and the charger needs one. If one has too few, skip this step. If the robot is on the charger, count the route only if no dry square is left. When you go back, the square becomes dry again.
  corners: >-
    The robot must not enter the charger too early, because it stays there. The charger itself needs only one open side. The door and the charger can be next to each other, and the room can have only these two squares. If the table cuts the room into two parts, the answer is 0.
complexity:
  time: O(3^s)
  space: O(s)
  why: Here s is the number of squares, and at each one there are at most three new directions. The check for lost squares cuts off almost all of these routes.
method:
  name: Turn back as soon as something is lost
  spot:
    - Everything must be used exactly once
    - The grid is tiny, with at most about 40 squares
    - Most tries fail, but the reason shows up early
  steps:
    - Try all moves, and take each one back after the search.
    - After each move, look only at the places that it has changed.
    - If one of them can never be finished, stop.
    - Count complete routes only.
  why: >-
    The search tries each possible next square at each point, so without the check, it finds each route exactly once. The check never removes a good route. In a complete route, the robot comes into each square through one side and leaves through another one, and both were open just before. Only the charger is different, because the robot does not leave it. So if a square has fewer open sides, no route can be completed from here.
ways:
  - name: Try all routes
    time: O(3^s)
    note: Good for up to about 30 squares.
  - name: Turn back early
    time: O(3^s)
    note: The bound is the same, but in practice the search is many times faster.
  - name: Remember sets of squares
    time: O(2^s × s)
    note: The rest only depends on the wet squares and on where the robot is. Good if many routes lead to the same position.
  - name: Row by row with a border
    time: O(s × b)
    note: Keep only how the open ends at the border are connected, where b is the number of such borders. The way to go for much larger rooms.
tips:
  - Colour the squares like a chessboard. Each step changes the colour, so the numbers of both colours can differ by at most one. Many rooms are impossible for this reason alone.
  - Save the neighbours of each square once at the start. Then the search has no checks for the walls.
  - Check only what the last step has changed. A check of the whole room in each step costs more than it saves.
twists:
  - change: The robot may end anywhere.
    then: Then any single square may have only one open side, but not two of them.
  - change: You want one route, not all of them.
    then: Stop at the first one. Always go to the neighbour with the fewest open sides first.
  - change: The robot can cross a wet square, but this costs a minute.
    then: Now you want the shortest route. Store the best time for each set of squares and place.
practice:
  name: Unique Paths III
  url: https://leetcode.com/problems/unique-paths-iii/
bug:
  hints:
    - In the samples, the robot never passes right beside the charger before the end.
    - The charger has only one open side left. Is the route lost?
  broken: 'near[from].every((other) => !dry[other] || other === next || open(other) > 1)'
  fixed: 'near[from].every((other) => !dry[other] || other === next || open(other) > (other === charger ? 0 : 1))'
  why: The robot has to leave each square again, but not the charger. The broken line gives up although the last square can still be reached.
---
A robot mops the floor of a small room. The room is a grid of squares. Some squares are taken by tables, and all others must be mopped.

The robot starts at the door and mops the square on which it stands. In each step, it moves to a square above, below, to the left or to the right. It never goes back to a square that is already wet, and it cannot go through tables. As soon as it reaches its charger, it stops there for the day.

In how many ways can the robot mop the whole room? The squares with the door and the charger must be mopped as well.

## Input

The first line has `R` and `C`. Each of the next `R` lines describes one row. A `D` is the door, a `P` is the charger, a `.` is another square to mop, and a `#` is a table.

## Output

Print the number of different routes.

## Limits

- `1 ≤ R, C ≤ 6`
- there is exactly one door and exactly one charger
