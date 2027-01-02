---
title: The game on top of the pile
level: medium
topic: fenwick-trees
added: 2027-01-02T15:12:00+06:00
summary: Take a game out of the pile, play it and put it on top. How many games are above it each time?
time: 1
memory: 256
samples: 2
notes:
  - There are 3 games above game 4. Then the pile is 4, 1, 2, 3, and 2 games are above game 2. Then the pile is 2, 4, 1, 3, and 2 games are above game 1.
  - Game 1 is on top from the beginning, and it stays there.
hints:
  - If you move a game to the top, the place number of many other games changes. Could you give out places in a way that the others keep their number?
  - Leave a lot of free space above the pile. A game that is played gets the next free place at the top. What is left at its old place?
  - Now the number of games above a place is the number of used places before it. Which structure counts used places quickly while they change?
quiz:
  options: [linked-lists, stacks, queues]
  tell: >-
    You need to know how many items are in front of a place, while items appear and disappear. These are sums of beginnings with changes.
thinking:
  limits: >-
    There are up to 200,000 games and 200,000 rounds. Moving all games in a list for each round could take 40,000,000,000 steps. So each round may only cost a few steps.
  slow: >-
    Keep the pile as a list. Look for the game from the top, take it out, and put it at the front.
  pattern: >-
    Nobody asks for the exact place numbers. Only the number of games above is important, and holes do not count.
  build: >-
    Make a row with one free place for each round and, after them, one place for each game. At the beginning, the games stand in the last places, and a Fenwick tree has a 1 for each of them. In each round, ask the tree for the sum of all places before the place of the game. This is the answer. Then change the 1 at the old place to 0, and give the game the last free place in front. Put a 1 there, and remember the new place.
  corners: >-
    The old place must become empty, because otherwise the game counts twice. If a game is already on top, the answer is 0, but it still moves to a new place. The free places are used from back to front.
complexity:
  time: O((n + q) × log(n + q))
  space: O(n + q)
  why: Each round needs one sum and two changes in the tree.
method:
  name: Free places in front and a counting tree
  spot:
    - Items jump to the front again and again
    - Only the number of items in front is asked
    - Shifting everything would be too slow
  steps:
    - Leave free places in front.
    - Count the used places before the item.
    - Empty its old place.
    - Give it the next free place.
  why: >-
    The order of the used places from front to back is always the order of the pile from top to bottom. This is true at the beginning. In each round, the played game moves to a place in front of all used places, so it is on top. All others keep their places, so their order does not change, which is exactly what happens in the real pile. The games above a game are those with a place before its own. The tree has a 1 for each used place and a 0 for each empty one. So the sum before its place is the number of games above it. There is one free place for each round, so they are always enough.
ways:
  - name: A real list
    time: O(n × q)
    note: Look for the game and move it. Good for testing.
  - name: Places with holes
    time: O((n + q) × log(n + q))
    note: A Fenwick tree counts the used places.
  - name: A tree with random ranks
    time: O((n + q) × log(n))
    note: It can really move an item to the front. This needs no free places, but more code.
tips:
  - If you know how many moves will come, leave that many free places.
  - Ask if you need real positions or only an order.
  - When an item moves in a counting tree, take away the old mark before you think about the new one.
twists:
  - change: The game goes to the bottom of the pile.
    then: Leave the free places behind the pile and not in front of it.
  - change: You also want to know which game is at place k.
    then: Walk down the Fenwick tree to the k-th used place, and keep a list of which game is at which place.
  - change: Only the 100 top games are interesting.
    then: A short list is enough. Moving 100 items is fast.
practice:
  name: Queries on a Permutation With Key
  url: https://leetcode.com/problems/queries-on-a-permutation-with-key/
bug:
  hints:
    - In the samples, no game is played that was below another game that has already been played.
    - Take three games, and play game 2 and then game 3. How many games are above game 3? How many times does game 2 count?
  broken: 'add(place[game], 0)'
  fixed: 'add(place[game], -1)'
  why: A played game leaves its old place. In the broken code, the mark stays there, and the game counts twice for all games below.
---
You have `n` board games in one pile. Game 1 is on top, then comes game 2, and game `n` is at the bottom.

In each of the next `q` rounds, somebody chooses a game. You take it out of the pile, and after the round, you put it on top.

For each round, print how many games are above the chosen game at this moment.

## Input

The first line has `n` and `q`. The second line has `q` numbers, the chosen games in their order.

## Output

Print `q` numbers in one line.

## Limits

- `1 ≤ n, q ≤ 200,000`
- the chosen games are from `1` to `n`
