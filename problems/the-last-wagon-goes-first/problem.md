---
title: The last wagon goes first
level: easy
topic: linked-lists
added: 2027-01-01T13:20:00+06:00
summary: Again and again, the last wagon of a train moves to the front. Find the train after a gigantic number of moves.
time: 2
memory: 256
samples: 2
notes:
  - The train is 2, 4, 1, 3. After the first move, it is 3, 2, 4, 1, and after the second one 1, 3, 2, 4.
  - The train is 1, 2, 3. After one move, it is 3, 1, 2.
hints:
  - After how many moves does the train look the same as at the beginning? What does this say about a gigantic k?
  - After n moves, everything is back in place, so only the remainder of k by n matters. Now look at this small number of moves. Do the wagons at the end keep their order among each other?
  - They do. So the last few wagons move to the front as one block. Join the last wagon to the first one, and the train becomes a ring. Then open the ring at the right place.
quiz:
  options: [queues, number-theory, two-pointers]
  tell: >-
    The items only know who comes next, and a whole block changes its place. So only a few links have to be changed.
thinking:
  limits: >-
    There are up to 200,000 wagons, and k can be 1,000,000,000,000,000. Each single move needs a walk to the end of the train, so playing them all is impossible. Two walks along the train are enough.
  slow: >-
    Make every move on its own. Find the last wagon, take it off, and put it in front.
  pattern: >-
    In a ring, a move does not change any link. It only changes where the train begins. So k moves mean that the beginning goes back by k places around the ring.
  build: >-
    Walk to the last wagon, and link it to the first one. Let rest be k modulo n. The first n - rest wagons stay together at the back. So walk from the old first wagon to wagon number n - rest. The one behind it is the new first wagon, and this wagon becomes the last one.
  corners: >-
    If k is a multiple of n, nothing changes, and the ring is opened exactly where it was closed. A train with a single wagon always stays the same.
complexity:
  time: O(n)
  space: O(1)
  why: There is one walk to the end and one to the cut. Apart from the links, only a few numbers are needed.
method:
  name: Close the ring, then open it elsewhere
  spot:
    - A chain is turned by some places
    - The number of turns can be gigantic
    - The order of the items stays the same around the circle
  steps:
    - Find the last item, and link it to the first.
    - Take the remainder of the turns by the length.
    - Walk to the item that should be the last one.
    - Cut the ring behind it.
  why: >-
    Think of the train as a ring in which the last wagon is followed by the first one. A move takes the last wagon and puts it before the first one. But in the ring, it already is before the first one. So no neighbours change, and only the beginning goes one place back. After k moves, it went back by k places. After n places, it is where it was, so only the remainder counts. Going back by rest places from the first wagon is the same as going forwards by n - rest places. So the new first wagon stands behind wagon number n - rest.
ways:
  - name: Every move on its own
    time: O(n × k)
    note: Good for testing with small numbers.
  - name: Write down the train as a list
    time: O(n)
    note: Then cut the list and swap both parts. It is easy, but it needs a second list.
  - name: Two walkers
    time: O(n)
    note: The second walker starts rest places later. When it is at the end, the first one stands at the cut.
  - name: Ring
    time: O(n)
    note: Change two links, and everything is done.
tips:
  - If something is repeated very often, look for the number of steps after which it starts again.
  - Draw the chain as a ring. Then you see which links change, and there are only two of them.
  - Check the case in which the remainder is 0. It should work without an extra rule.
twists:
  - change: The first wagon moves to the end again and again.
    then: The ring turns the other way. Cut behind wagon number rest. If rest is 0, nothing changes.
  - change: Only the wagons from place a to place b are turned.
    then: Take this part out, turn it like a train of its own, and link it in again. An imaginary wagon in front helps if a is 1.
  - change: Questions about single places come after the turning.
    then: You do not need to change anything. Place p after the turning is place p - rest before it, counted around the ring.
practice:
  name: Rotate List
  url: https://leetcode.com/problems/rotate-list/
bug:
  hints:
    - In the samples, there are fewer moves than wagons.
    - A train has 3 wagons, and there are 4 moves. Where should the ring be cut?
  broken: 'const stay = n - k'
  fixed: 'const stay = n - (k % n)'
  why: After n moves, the train is the same again. Without the remainder, the number of wagons that stay can fall below zero.
---
A toy train has `n` wagons in a long chain. Each wagon only knows which wagon hangs behind it.

A child plays a simple game. In each move, the last wagon is taken off and put in front of all the others. So the last wagon becomes the first one.

The child makes `k` moves. How do the wagons hang together after that?

## Input

The first line has `n`, the number of the first wagon, and `k`. The second line has `n` numbers. Number `i` is the wagon behind wagon `i`, or `0` if wagon `i` is the last one.

## Output

Print the number of the new first wagon in the first line. In the second line, print the wagon behind each wagon `1` to `n`, in the same way as in the input.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ k ≤ 1,000,000,000,000,000`
- all `n` wagons are in the same chain
