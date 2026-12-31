---
title: One ticket for each line
level: medium
topic: graphs
added: 2026-12-31T13:22:00+06:00
summary: A ticket is good for one tram line, as far as you like. How many tickets do you need to cross the city?
time: 3
memory: 256
samples: 2
notes:
  - Take the first line from stop 1 to stop 2, and then the third line to stop 7. No single line has both stops.
  - The two lines have no stop in common, so you can never leave the first one.
hints:
  - The number of stops on the way does not cost anything. So what is one step in this task?
  - One step is a whole tram line. With one ticket, you reach all stops of all lines that pass your start. What do you reach with two?
  - Search in waves from the start. When you reach a stop, look at each line that passes it. If you have not used this line before, all its new stops need one more ticket. After that, never look at this line again.
quiz:
  options: [shortest-paths, union-find, dynamic-programming]
  tell: >-
    You want the fewest steps, and each step costs the same. The trick is to choose the right things as steps, which are the lines and not the stops.
thinking:
  limits: >-
    There are up to 200,000 stops and 100,000 lines, but all lines together list at most 500,000 stops. If you join each pair of stops on the same line, one long line alone gives about 20,000,000,000 pairs. Reading each list once or twice is fine.
  slow: >-
    Keep a set of stops that you can reach. In each round, go through all lines, and if a line has a stop in the set, add all its stops. The number of rounds is the number of tickets. This takes too long if there are many rounds.
  pattern: >-
    Think of the lines as points too. A stop is linked with each line that passes it. Then a ride from one stop to another on the same line is one step to the line and one step back, and this needs only one link for each number in the input.
  build: >-
    For each stop, note the lines that pass it. Start with 0 tickets at the first stop, and put it in a queue. Take the next stop from the queue. For each of its lines that was not used before, mark the line as used, and give each of its stops without a number one ticket more than this stop. Put these stops in the queue.
  corners: >-
    If you are already at the goal, the answer is 0, even if no tram stops there. A stop may have no line at all, and then the answer can be -1. A tram goes in both directions, so the order in the list means nothing. Without the mark for used lines, a stop with many long lines makes the search very slow.
complexity:
  time: O(n + s)
  space: O(n + s)
  why: Here s is the total length of all lists. Each line is opened once, and each stop is taken from the queue once.
method:
  name: Search in waves over groups
  spot:
    - Everything inside a group can be reached in one step
    - Groups share members, and these are the places to change
    - The fewest steps are wanted, and each costs the same
  steps:
    - Note the groups of each member.
    - Search in waves from the start.
    - Open each group only once, at its first member.
    - All new members of the group get one step more.
  why: >-
    The queue holds the stops in the order of their number of tickets. When a line is opened for the first time, it is opened from a stop with the fewest tickets among all its stops, because stops with fewer tickets come out of the queue first. So with this line, no stop on it can be reached for less than one ticket more. Opening it again later could only offer the same or a worse number, so it is safe to skip it. Every trip is a series of lines, and each line on it is opened at the latest when the trip would use it, so the number for the goal is never too large.
ways:
  - name: Rounds over all lines
    time: O(t × s)
    note: Here t is the answer. Short and good for testing, but slow for long trips.
  - name: Links between lines with a common stop
    time: O(m² + s)
    note: The search then runs over lines alone. A busy stop with 100,000 lines gives far too many links.
  - name: Waves over stops and lines
    time: O(n + s)
    note: Each number in the input is one link, and each line is opened once.
tips:
  - If a group joins all its members with each other, add one extra point for the group. This turns k² links into k.
  - Mark something as done when you put it in the queue, and not when you take it out. Otherwise it can get in many times.
  - Before you code a search, say in one sentence what a step costs. Here it is a ticket, so stops on the way are free.
twists:
  - change: Each line has its own ticket price.
    then: The steps have different costs now. Use Dijkstra's method over stops and lines, and pay when you enter a line.
  - change: You also want to change at as few stops as possible after the number of tickets.
    then: This is the number of tickets minus one, so there is nothing new to do.
  - change: You may also walk between some pairs of stops for free.
    then: Steps can cost 0 or 1 now. Put stops that you reach for free at the front of the queue.
practice:
  name: Bus Routes
  url: https://leetcode.com/problems/bus-routes/
bug:
  hints:
    - In the samples, you always ride in the direction in which the stops are listed.
    - There is one line with the stops 1, 2 and 3. You are at stop 3 and want to go to stop 1.
  broken: 'for (const next of lines[line].slice(lines[line].indexOf(stop))) {'
  fixed: 'for (const next of lines[line]) {'
  why: The broken line only looks at the stops that come later in the list. But the trams go in both directions, so all stops of the line can be reached.
---
The trams of a city have a simple rule for tickets. You buy a ticket for one line, and with it you can ride on this line as far as you like, in both directions.

You are at stop `a` and want to go to stop `b`. You can change between two lines at each stop that is on both of them, but for each line you need its own ticket.

How many tickets do you have to buy?

## Input

The first line has `n`, `m`, `a` and `b`. There are `n` stops with the numbers from `1` to `n`, and `m` tram lines. Each of the next `m` lines describes one tram line. It has the number of its stops `c`, and then the `c` stops in the order of the ride. No stop is twice on the same line.

## Output

Print the smallest number of tickets. If you cannot get to stop `b` by tram, print `-1`. If `a` and `b` are the same stop, print `0`.

## Limits

- `2 ≤ n ≤ 200,000`
- `1 ≤ m ≤ 100,000`
- `2 ≤ c ≤ n`, and all lines together list at most `500,000` stops
- `1 ≤ a, b ≤ n`
