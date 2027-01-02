---
title: A plate for the first in line
level: medium
topic: heaps
added: 2027-01-02T17:18:00+06:00
summary: The first one in line takes the plate and comes back later to the old place. Who gets how much?
time: 1
memory: 256
samples: 2
notes:
  - Guest 1 takes the first plate and is away until time 6. At time 2, guest 2 takes 3 dumplings. At time 4, both are away, so nobody gets the plate. At time 7, guest 1 is back in front and takes 2 more.
  - Guest 1 is away until time 11, guest 2 until 12 and guest 3 until 13.
hints:
  - At the time of a plate, which guests are in the line, and which one is the first? What do you have to know about the others?
  - Keep two groups, the guests in line and the guests who are away. What do you ask each group for?
  - From the first group, you always want the smallest number. From the second one, you want the earliest time of return. Which structure gives you the smallest item again and again?
quiz:
  options: [queues, greedy, segment-trees]
  tell: >-
    Again and again, the smallest item of a changing group is needed. Once it is the smallest number, and once the earliest time.
thinking:
  limits: >-
    There are up to 200,000 guests and 200,000 plates. Looking at all guests for each plate could take 40,000,000,000 steps. So each plate may cost only a few steps.
  slow: >-
    Keep the time of return for each guest. For each plate, walk from guest 1 on until you find somebody who is there.
  pattern: >-
    Things happen in the order of time. Between two plates, the only change is that some guests come back, and the earliest ones come first.
  build: >-
    Put all guests into a heap that gives the smallest number. Use a second heap for the guests who are away, which gives the earliest time of return. For each plate at time t, first look at the second heap. As long as its first guest is back at time t or earlier, move this guest into the first heap. Then take the smallest number from the first heap. This guest gets the plate and goes into the second heap with the time t + s. If the first heap is empty, nobody gets the plate.
  corners: >-
    A guest who comes back at exactly the time of a plate can already take it. If nobody is in line, the plate is lost and nobody has to go away. The sums can be large, because one guest may take many plates.
complexity:
  time: O((n + m) × log(n))
  space: O(n)
  why: Each plate moves at most one guest out of the line, so there are not more returns than plates.
method:
  name: One heap for here, one for away
  spot:
    - Events in the order of time
    - Items are busy for a while and then free again
    - Among the free ones, the smallest is taken
  steps:
    - Keep the free items by their rank.
    - Keep the busy ones by their end time.
    - Before each event, move finished ones back.
    - Take the best free item.
  why: >-
    The two heaps always show the true state at the time of the last plate. Between two plates, nobody leaves the line, and a guest comes back exactly if the time of return has passed. The second heap shows these guests first, so we can stop at the first one who is still away, because all others come back even later. So right before each plate, the first heap holds exactly the guests in line. All guests go back to their old places, so the order in the line is always the order of the numbers. This is why the first one in line is the smallest number in the heap. All steps together are few. A guest goes away at most once for each plate, and comes back at most as often.
ways:
  - name: Walk along the line
    time: O(n × m)
    note: Good for testing.
  - name: Two heaps
    time: O((n + m) × log(n))
    note: Follows the time step by step.
  - name: Tree over the guests
    time: O((n + m) × log(n))
    note: Keep the time of return for each guest in a segment tree with smallest values. Then walk down to the first guest who is there.
tips:
  - If items change between free and busy, use one heap for each state.
  - Move finished items back only when the next event comes.
  - A time and a number can be stored as one number, time × size + number.
twists:
  - change: Guests go to the end of the line when they come back.
    then: Then the line is a real queue. The second heap stays, and the first one becomes a simple list.
  - change: Each guest has an own time for eating, and a plate does not matter for it.
    then: Use the time of the guest in place of s. Nothing else changes.
  - change: The times of the plates are not sorted.
    then: Sort the plates by time first.
practice:
  name: Somen Nagashi
  url: https://atcoder.jp/contests/abc320/tasks/abc320_e
bug:
  hints:
    - In the samples, no guest comes back at exactly the time of a plate.
    - There is one guest. A plate comes at time 1 with s = 4, and the next one at time 5. Who gets the second plate?
  broken: 'while (away.length > 0 && Math.floor(away[0] / size) < time) push(line, pop(away) % size)'
  fixed: 'while (away.length > 0 && Math.floor(away[0] / size) <= time) push(line, pop(away) % size)'
  why: A guest who returns at the time of the plate is already in line. The broken line lets this guest miss the plate.
---
At a party, `n` guests stand in line at the kitchen window. Guest 1 is at the front, then comes guest 2, and so on.

From time to time, a plate with dumplings comes out of the window. The first guest in line takes the whole plate and goes away to eat. After some time, this guest comes back and goes to the old place in the line, so that the guests in line are always sorted by their numbers.

If a guest comes back at exactly the time when a plate comes out, this guest is already in line for this plate. If nobody is in line, nobody gets the plate.

How many dumplings does each guest get in total?

## Input

The first line has `n` and `m`. Then `m` lines follow with `t`, `w` and `s`. At the time `t`, a plate with `w` dumplings comes out, and who takes it comes back at the time `t + s`.

The plates are given in the order of time, and all times are different.

## Output

Print `n` lines with the number of dumplings for each guest, from guest 1 to guest `n`.

## Limits

- `1 ≤ n, m ≤ 200,000`
- `1 ≤ t, w, s ≤ 1,000,000,000`
