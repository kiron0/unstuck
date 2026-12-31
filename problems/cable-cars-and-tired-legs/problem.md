---
title: Cable cars and tired legs
level: medium
topic: heaps
added: 2026-12-31T22:21:00+06:00
summary: Each climb costs energy or one cable car ticket. How far along the trail can you get?
time: 3
memory: 256
samples: 2
notes:
  - The climbs are 6, 5 and 4. With two tickets for 6 and 5 and 4 of your energy for the last climb, you get to the end.
  - The climbs are 3 and 8, and you have no tickets. After the first one, 4 of your energy is left, and this is too little for the second one.
hints:
  - Suppose you already know how far you go. Which climbs would you do by cable car?
  - The highest ones, of course. But on the way, you do not know yet what comes. Can you decide later which climbs were done by cable car?
  - Do each climb by cable car at first, and keep all these climbs in a heap. If there are more of them than tickets, the lowest one was done on foot after all, so pay its energy now. If the energy goes below 0, you cannot reach this point.
quiz:
  options: [greedy, binary-search, dynamic-programming]
  tell: >-
    A few climbs are special, always the largest ones so far. As new climbs arrive, the smallest of the special ones has to leave, and a heap gives you exactly this one.
thinking:
  limits: >-
    There are up to 200,000 points on the trail. Sorting all climbs again for each point is too slow. One push and one pop in a heap for each climb is fine.
  slow: >-
    For each point of the trail, take all climbs before it, sort them, give tickets to the highest ones, and check if the energy is enough for the rest.
  pattern: >-
    A ticket is worth as much as the climb that it saves, so tickets belong to the highest climbs. When you go one point further, only one climb is new. It either gets no ticket, or it takes the ticket from the lowest climb that has one.
  build: >-
    Walk along the trail. If the next point is higher, put the climb into a heap with the smallest value on top. If the heap has more climbs than you have tickets, take out the smallest one and subtract it from your energy. If the energy is below 0, print the point before this one. If you get to the end, print n.
  corners: >-
    Going down or along costs nothing. With 0 tickets, each climb leaves the heap at once. The energy can become exactly 0, and this is still fine.
complexity:
  time: O(n × log n)
  space: O(n)
  why: Each climb enters the heap once and leaves it at most once.
method:
  name: Decide first, change your mind later
  spot:
    - A few free passes for the most expensive steps
    - The steps come one after another
    - The longest possible beginning is asked for
  steps:
    - Give each new step a pass.
    - If there are too many passes, take back the cheapest one.
    - Pay for that step now.
    - Stop when you cannot pay.
  why: >-
    For a fixed point, the least energy is needed if the tickets go to the highest climbs before it. Any other plan has a ticket on a climb and none on a higher one, and swapping them saves energy. The heap always holds the highest climbs so far, as many as there are tickets. This stays true with each new climb, because only the smallest of the old ones and the new one leaves. So the paid energy is the least possible for each point. This number never gets smaller on the way, so the first point that cannot be paid is also the end, and no later point can be reached.
ways:
  - name: Sort for each point
    time: O(n² × log n)
    note: Follows the first idea. Good for testing.
  - name: Halve the range of points
    time: O(n × log² n)
    note: If a point can be reached, all points before it can be reached too. So search for the last one, and sort once for each guess.
  - name: Heap of tickets
    time: O(n × log n)
    note: One walk, and the answer is there as soon as the energy is gone.
tips:
  - To keep the k largest values of a growing list, use a heap with the smallest value on top.
  - If an early decision may turn out wrong, make it so that you can take it back cheaply. This idea is useful in many greedy tasks.
  - Here, "later" does not mean that you change the past. You only write down later which of the climbs were paid.
twists:
  - change: You want to know the least energy to reach the end with k tickets.
    then: Sort all climbs, leave out the k highest ones, and add up the rest.
  - change: Each ticket is only valid for climbs of at most h metres.
    then: Higher climbs must be done on foot. Pay for them at once, and put only the others into the heap.
  - change: You find new tickets at some points.
    then: From this point on, allow one more climb in the heap. But a climb that was paid already cannot come back, so keep the paid ones in a second heap with the highest one on top.
practice:
  name: Furthest Building You Can Reach
  url: https://leetcode.com/problems/furthest-building-you-can-reach/
bug:
  hints:
    - In the samples, a climb that is too much for the tickets is never higher than the ones that have a ticket.
    - You have one ticket and energy 3. The climbs are 2 and 7. Which one should be done by cable car?
  broken: 'const onFoot = climb'
  fixed: 'const onFoot = pop(rides)'
  why: The broken line gives the tickets to the first climbs and always walks the new one. But if the new climb is higher than an old one, the old one should be done on foot.
---
A mountain trail has `n` viewpoints, one after another. You start at the first one, and you know the height of each of them.

Going down or staying at the same height is easy and costs nothing. Going up to the next viewpoint costs as much energy as the difference in height. But there is also a cable car for each climb. A ticket is good for one climb of any height, and then the climb costs no energy.

You have `t` tickets and the energy `e`. How far can you get?

## Input

The first line has `n`, `t` and `e`. The second line has `n` numbers, the heights of the viewpoints in the order of the trail.

## Output

Print the number of the last viewpoint that you can reach. The first one has the number `1`.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ t ≤ n`
- `0 ≤ e ≤ 1,000,000,000,000`
- each height is from `0` to `1,000,000,000`
