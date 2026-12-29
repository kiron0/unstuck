---
title: Plates and gates
level: medium
topic: graphs
added: 2026-12-29T19:17:00+06:00
summary: In a hedge maze, stone plates open and close the gates. What is the shortest way out?
time: 3
memory: 256
samples: 2
notes:
  - The plate a opens the gate A. The way to the right then has 4 steps.
  - The plate is on the wrong side. Go to it, come back over the start, and walk through the gate.
hints:
  - Without gates, a search in waves finds the shortest way. Why is it wrong here to visit each place only once?
  - In the second sample, you stand at the start twice. What is different the second time?
  - Two moments are the same only if you stand at the same place and the same gates are open. There are 6 letters, so 64 sets of open gates. Search in waves over all pairs of a place and a set.
quiz:
  options: [heaps, strings, fenwick-trees]
  tell: >-
    The fewest steps are wanted, and each step costs the same. What you can do depends on the place and on a small set of things.
thinking:
  limits: >-
    There are at most 10,000 places and 64 sets of open gates. This makes 640,000 pairs with four steps each.
  slow: >-
    Try each order of plates, and measure the ways between them. But you may need a plate twice, so the number of orders has no clear end.
  pattern: >-
    If the same place can mean different things, the place alone is not enough. Add to it what you need to know about the past. Here, this is the set of open gates, and it fits into 6 bits.
  build: >-
    Give each pair of place and set one number, such as place × 64 + set. Begin with the start and the empty set. Take the pairs from a queue. For each of the four neighbours, skip hedges and closed gates. On a plate, change the bit of its letter. If the new pair has no number of steps yet, save it and put it into the queue. The first time you reach the exit is the shortest way.
  corners: >-
    A plate can also close a gate, so each step on it matters. There can be several plates and gates with the same letter, and a gate without any plate stays closed forever. If the queue gets empty, there is no way out.
complexity:
  time: O(r × c × 2ᵍ)
  space: O(r × c × 2ᵍ)
  why: Here g is the number of letters. Each pair enters the queue at most once and tries four neighbours.
method:
  name: Search over places and sets
  spot:
    - The fewest steps in a grid or a graph
    - Keys, switches or used items change what is possible
    - There are only a few such things
  steps:
    - Write down what you must know besides the place.
    - Give each pair of place and set one number.
    - Search in waves over these pairs.
    - Stop when you reach the goal with any set.
  why: >-
    What can happen from now on depends only on the place and the open gates. It does not matter how you got there. So the pairs are the points of a larger graph without any special rules, and each step joins two of them. In such a graph, a search in waves reaches each point with the fewest steps. A shortest way never needs the same pair twice, because you could cut out the part in between.
ways:
  - name: Try all orders of plates
    time: O(p! × r × c)
    note: Only right if each plate is used at most once.
  - name: Search over places and sets
    time: O(r × c × 2ᵍ)
    note: The usual way.
  - name: The same search from both ends
    time: O(r × c × 2ᵍ)
    note: Often looks at far fewer pairs, but you must start from the exit with all 64 sets.
tips:
  - Put one extra column of hedges at the end of each row, and one row of hedges above and below. Then you never have to test for the border.
  - open ^ bit changes a gate, and open | bit only opens it. Think about which one the rules need.
  - Count the pairs before you write any code. If there are more than some ten million, you need another idea.
twists:
  - change: Plates are keys that you pick up, so a gate never closes again.
    then: Use open | bit. The search stays the same.
  - change: Some steps take longer than others.
    then: Use Dijkstra on the same pairs.
  - change: You can climb over a hedge at most three times.
    then: Add the number of climbs so far to the pair. This makes four times as many of them.
practice:
  name: Shortest Path to Get All Keys
  url: https://leetcode.com/problems/shortest-path-to-get-all-keys/
bug:
  hints:
    - In the samples, no shortest way steps on two plates with the same letter.
    - You walk over two plates a, one after the other. Is the gate A open after that?
  broken: 'const after = plate < 0 ? open : open | (1 << plate)'
  fixed: 'const after = plate < 0 ? open : open ^ (1 << plate)'
  why: The broken line only opens gates and never closes them. So it finds ways through gates that are closed in the real maze.
---
A hedge maze is a grid with `R` rows and `C` columns. You stand at the start and want to reach the exit. In each step, you go to one of the four places next to you.

- `#` is a hedge, and `.` is a free path.
- `S` is the start, and `X` is the exit.
- A capital letter from `A` to `F` is a gate. You can only enter it while it is open.
- A small letter from `a` to `f` is a stone plate. Each time you step on it, all gates with this letter change. Closed gates open, and open gates close.

At first, all gates are closed. What is the smallest number of steps to the exit?

## Input

The first line has `R` and `C`. Each of the next `R` lines has `C` characters.

## Output

Print the smallest number of steps, or `-1` if there is no way.

## Limits

- `1 ≤ R, C ≤ 100`
- there is exactly one start and one exit
- each letter can appear many times or not at all
