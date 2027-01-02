---
title: One round for the street sweeper
level: hard
topic: network-flow
added: 2027-01-02T10:12:00+06:00
summary: Some streets are one-way. Is there a round trip that uses every street exactly once?
time: 1
memory: 256
samples: 2
notes:
  - The round 1, 2, 3, 1 works. The street between 2 and 3 has two directions, and the machine uses it from 2 to 3.
  - Only one street ends at place 1. The machine can leave this place, but it cannot come back on another street.
hints:
  - Suppose each street already has a direction. What must be true at each place, so that one round over all streets is possible?
  - Give every two-way street any direction for now. At some places, too many streets go out, and at others too many come in. What happens to these numbers if you turn one street around?
  - Turn a whole chain of two-way streets, from a place with too many streets out to a place with too many streets in. What changes at the places in between? This is a well-known kind of search.
quiz:
  options: [graphs, matching, union-find]
  tell: >-
    One unit too much at one place has to travel over streets to a place where it is missing. Each street can carry it once.
thinking:
  limits: >-
    There can be 2,000 two-way streets, and each has two directions. Trying all choices is hopeless. But each turn of a chain repairs one place for good, so at most 1,000 searches are needed.
  slow: >-
    Try both directions for each two-way street, and check for each choice if the numbers fit at every place.
  pattern: >-
    With fixed directions, the question is easy. So the real question is how to choose the directions, and a wrong choice can be repaired with a chain.
  build: >-
    Use each two-way street in the written order for now. For each place, count the streets out minus the streets in. If this number is odd anywhere, the answer is no. Otherwise, take a place with a positive number. Search from there over two-way streets in their current direction, until you find a place with a negative number. Turn all streets of this way around. The first number falls by 2, the last one rises by 2, and nothing changes in between. If the search finds no such place, the answer is no. At the end, check that all streets belong to one connected part.
  corners: >-
    One-way streets may never be turned around. Two streets can join the same two places. Places without a street do not matter. If the town has two separate parts with streets, one round is impossible.
complexity:
  time: O(m²)
  space: O(n + m)
  why: Each search looks at every street at most twice, and there are at most m / 2 searches.
method:
  name: Repair with chains
  spot:
    - Each link needs a direction
    - The same number must go in and out at each point
    - A wrong choice can be undone later
  steps:
    - Choose any directions.
    - Count out minus in at each point.
    - Find a chain from a surplus to a lack.
    - Turn the whole chain.
  why: >-
    If all streets have a direction, and they are connected, then one round is possible exactly if at each place as many streets go out as come in. This is an old result of Leonhard Euler. A chain makes two places better and no place worse, so the total surplus always falls. Now suppose that no place with a lack can be reached from a place with a surplus. Look at all places that can be reached. Every two-way street at the border of this area already comes in, because otherwise you could go on. So all these streets help already, and still more streets go out of the area than come in. No other choice can be better, so the answer is no. This is the same argument as for the largest flow and the smallest cut.
ways:
  - name: All directions
    time: O(2ᵐ × m)
    note: For up to about 15 two-way streets. Good for testing.
  - name: Turn chains
    time: O(m²)
    note: Short code, and no extra points are needed.
  - name: A ready-made flow
    time: O(m × √m)
    note: Add a source for the places with a surplus and a goal for the places with a lack. Each two-way street has room for 1. Dinic's method is fast here.
tips:
  - First ask what would be enough if all choices were made. Then look for the choices.
  - Turning one link changes the difference by 2. So an odd difference can never be repaired.
  - Check at the end that everything is connected. Right numbers at each place are not enough.
twists:
  - change: Print the round itself.
    then: Find the directions first. Then walk until you are stuck, and add the places to the round when you go back.
  - change: The machine may end at another place than its start.
    then: Then one place may have one street more out, and another one may have one more in. Add a street between two such places.
  - change: All streets have two directions.
    then: Then it is enough that the number of streets is even at each place.
practice:
  name: Euler Circuit
  url: https://onlinejudge.org/external/107/10735.pdf
bug:
  hints:
    - In the samples, no one-way street stands in the way.
    - Try two places and two one-way streets, both from 1 to 2. Is a round possible? What does the broken code do with them?
  broken: 'if (from[street] !== place) continue'
  fixed: 'if (from[street] !== place || !free[street]) continue'
  why: A one-way street has a fixed direction. The broken line also turns one-way streets around, so it says yes too often.
---
A small machine sweeps the streets of a town. The town has `n` places and `m` streets, and each street joins two different places. Some of the streets are one-way. On all others, the machine can drive in either direction.

The machine should start at some place, drive along every street exactly once, and come back to its start. It can pass a place more than once. Places without any street do not have to be visited.

Is such a round possible?

## Input

The first line has `n` and `m`. Then `m` lines follow with `a`, `b` and `t`. If `t` is 1, there is a one-way street from `a` to `b`. If `t` is 2, there is a street between `a` and `b` with both directions.

Two places can be joined by more than one street.

## Output

Print `yes` or `no`.

## Limits

- `2 ≤ n ≤ 500`
- `1 ≤ m ≤ 2,000`
- `a` and `b` are different
