---
title: Claim rooms in the tree house
level: medium
topic: trees
added: 2027-01-02T06:16:00+06:00
summary: Two children claim rooms next to their own ones in turn. Where should the second one start to get the most?
time: 1
memory: 256
samples: 2
notes:
  - The first child starts in room 2. If the second one starts in room 4, the first one can never pass it. So the second child gets the rooms 4, 6 and 7.
  - From room 1, there is one way to room 2 and one to room 3. Both of them lead to just one room, and room 2 has the smaller number.
hints:
  - There is exactly one way between two rooms. What happens if the second child stands right next to the first one?
  - Without the start room of the first child, the tree house falls into parts. Can the second child ever get rooms from two different parts?
  - So the second child gets at most one part, and can get all of it. How large are the parts, if you know for each room how many rooms are in the branch under it?
quiz:
  options: [games, graphs, dynamic-programming]
  tell: >-
    Taking away one room leaves the branches under it and the rest above it. The sizes of the branches answer the question.
thinking:
  limits: >-
    There are up to 200,000 rooms. Playing the game for each start is hopeless, so the best start must be clear from the sizes alone.
  slow: >-
    Try each start room, and play the whole game with all possible moves.
  pattern: >-
    In a tree, one room can block everything behind it. So the game is decided by the first two rooms.
  build: >-
    Count the rooms in the branch of each room. Since the room above always has a smaller number, go from the last room to the first one, and add the size to the room above. Now look at the start room of the first child. The part above it has n minus the size of its own branch. Each room directly below it has a part with the size of its branch. Take the largest part, and the room of this part that is next to the start room.
  corners: >-
    If the first child starts in room 1, there is no part above. If two parts are equally large, take the room with the smaller number. The room above always has a smaller number than the rooms below.
complexity:
  time: O(n)
  space: O(n)
  why: Each room passes its size on once, and then the neighbours of one room are compared.
method:
  name: Sizes of the parts around one point
  spot:
    - There is only one way between two places
    - One place can block all others behind it
    - A point is taken out of a tree
  steps:
    - Count the size of each branch.
    - List the parts around the point.
    - Use n minus the size for the part above.
    - Take the largest part.
  why: >-
    The second child claims only rooms that are connected with its start room over its own rooms. So it can never pass the start room of the first child, and all of its rooms are in one part. This means that it cannot get more than the largest part has. Now let it start in the neighbour of the first start room that belongs to the largest part. Each way from the first child into this part goes through this neighbour, so the first child gets nothing there. The second child can take the rooms of this part one after the other, and nobody disturbs it. So it gets exactly this part. If it starts deeper in the part, the first child can take the neighbour with its next move, and the second one gets less.
ways:
  - name: Play the whole game
    time: far too much
    note: With at most about 8 rooms. Good for testing.
  - name: Walk from each neighbour
    time: O(n)
    note: Start at each neighbour of the start room and count all rooms without going back. This works for every kind of input.
  - name: Sizes from below
    time: O(n)
    note: One loop, because the rooms above have smaller numbers.
tips:
  - If you take one point out of a tree, the parts are its branches and the rest above it.
  - The part above has n minus the size of the own branch.
  - In a game on a tree, look for moves that block a whole part.
twists:
  - change: The second child only wants to have more rooms than the first one.
    then: This is possible if the largest part has more than half of all rooms.
  - change: The first child wants to start so that the second one gets as little as possible.
    then: Start in the centre of the tree, where the largest part is as small as possible.
  - change: There can also be circles between the rooms.
    then: Then one room does not block the way any more, and the game is really hard.
practice:
  name: Binary Tree Coloring Game
  url: https://leetcode.com/problems/binary-tree-coloring-game/
bug:
  hints:
    - In the samples, the best part is never above the start room.
    - Take four rooms in a chain, 1 above 2 above 3 above 4, and the first child starts in room 3. Where are more rooms left?
  broken: 'let most = 0'
  fixed: 'let most = n - size[start]'
  why: The rooms above the start room are a part too. The broken line treats this part as empty, so a smaller branch below wins.
---
A tree house has `n` rooms. Room `1` is at the top, and each other room hangs directly under one other room. There is a ladder between each room and the one above it. So there is exactly one way between two rooms.

Two children play a game. The first one claims room `s`. Then the second one claims any other room. After that, they take turns, and the first child begins. In each turn, a child claims a free room that has a ladder to one of their own rooms. If this is not possible, the turn is skipped. The game ends when no one can claim a room any more.

Both children try to get as many rooms as possible. In which room should the second child start, and how many rooms does it get then? If several rooms are equally good, take the one with the smallest number.

## Input

The first line has `n` and `s`. The second line has `n - 1` numbers. They tell for the rooms `2` to `n` which room is directly above.

## Output

Print the best start room and the number of rooms that the second child gets.

## Limits

- `2 ≤ n ≤ 200,000` and `1 ≤ s ≤ n`
- the room above room `i` has a number smaller than `i`
