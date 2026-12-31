---
title: Sweep every street
level: hard
topic: graphs
added: 2026-12-31T15:23:00+06:00
summary: A sweeping car must drive along each street at least once and come back. Find its shortest round.
time: 3
memory: 256
samples: 2
notes:
  - All streets together have a length of 19. The crossings 1 and 3 have three streets each, so one way between them has to be driven twice. The shortest one is the diagonal street with length 5.
  - Each crossing has two streets, so one round uses each street exactly once.
hints:
  - When can the car use each street exactly once and come back to its start?
  - Each time the car comes to a crossing, it has to leave it again. So this works exactly if each crossing has an even number of streets. What can you do about the others?
  - Drive some ways twice. A second drive from one odd crossing to another makes both even and changes nothing in between. So join the odd crossings in pairs, with shortest ways, so that the total is as small as possible. There are few of them, so use a table over sets.
quiz:
  options: [union-find, backtracking, greedy]
  tell: >-
    Every street has to be used, not every crossing visited. Such a round exists without repeating anything if all crossings are even, so only the odd ones cost extra.
thinking:
  limits: >-
    There are up to 100 crossings and 2,000 streets, but at most 16 crossings with an odd number of streets. A search over sets of streets is impossible. There are 65,536 sets of odd crossings, and shortest ways between all crossings take about 1,000,000 steps.
  slow: >-
    Search over all states, where a state is the crossing of the car and the set of streets that are already clean. This works for about 10 streets.
  pattern: >-
    Euler found that a round through all streets exists exactly if each crossing is even and everything is connected. So you do not have to find the round itself. You only have to pay for the extra ways that make all crossings even.
  build: >-
    Add up the lengths of all streets, and count the streets at each crossing. Compute the shortest ways between all crossings with the method of Floyd and Warshall. List the odd crossings. For each set of them, note the lowest price for joining them in pairs. Take the first one in the set, try each possible partner, and add the price of the rest. The answer is the sum of all streets plus the price of the full set.
  corners: >-
    There is always an even number of odd crossings, so pairs always work out. If there is none, nothing is added. Two crossings can be joined by several streets, and then the shortest one counts for the extra way, but all of them have to be cleaned. The start of the car does not matter, since the round goes through every crossing.
complexity:
  time: O(n³ + 2^k × k + m)
  space: O(n² + 2^k)
  why: Here k is the number of odd crossings. For each set, the first crossing is fixed, and only its partner is chosen.
method:
  name: Make all crossings even (postman round)
  spot:
    - Every link must be used at least once
    - The way ends where it starts
    - Only a few points have an odd number of links
  steps:
    - Add up all links.
    - Find the points with an odd number of links.
    - Compute the shortest ways between them.
    - Join them in pairs for the lowest price.
  why: >-
    Look at the best round and at the streets that it uses more than once. Count these extra drives alone. In the round, each crossing is even, so the extra drives must have an odd number at each odd crossing and an even number at all others. Start at an odd crossing and follow extra drives. You can only get stuck at another odd crossing, so the extra drives contain a way that joins two of them. Remove it and go on, and in the end all odd crossings are joined in pairs. So the extra drives cost at least as much as the best pairs. The other way round, if you add the best pairs as second drives, all crossings are even, and Euler's theorem gives a round with exactly this length.
ways:
  - name: Search over place and clean streets
    time: O(2^m × m)
    note: Dijkstra's method over all states. Good for testing.
  - name: Always join the two closest odd crossings
    time: O(n³)
    note: Easy, but sometimes wrong. The last two can be very far from each other.
  - name: Table over sets of odd crossings
    time: O(n³ + 2^k × k)
    note: Always right, and fast for up to about 20 odd crossings.
  - name: Matching in general networks
    time: O(n³)
    note: The blossom method finds the best pairs for any number of odd crossings, but it is long and difficult.
tips:
  - Ask what stops the perfect case. Here only the odd crossings do, and there are few of them.
  - When you split a set into pairs, always take the first item and choose its partner. Then no way of pairing is looked at twice.
  - The number of odd points in a network is always even. If your list has an odd length, there is a mistake in the counting.
twists:
  - change: The car may end at any crossing.
    then: Then two odd crossings can stay odd, one as the start and one as the end. Leave out the pair that saves the most, over all pairs and the best table entry for the others.
  - change: Each street needs to be swept on both sides, once in each direction.
    then: Now each crossing is left as often as it is entered. The answer is twice the sum of all streets.
  - change: Only some of the streets have to be swept.
    then: This is much harder, because the streets that must be swept may fall into separate parts.
practice:
  name: Jogging Trails
  url: https://open.kattis.com/problems/joggingtrails
bug:
  hints:
    - In the samples, there is at most one street between two crossings.
    - Three streets lead from crossing 1 to crossing 2, with the lengths 1, 5 and 9. Which one should be used twice?
  broken: 'distance[from][to] = length'
  fixed: 'distance[from][to] = Math.min(distance[from][to], length)'
  why: If several streets join the same two crossings, the broken line keeps the last one and not the shortest one. Then the extra way can be too long.
---
A small town has `n` crossings and `m` streets. Each street joins two crossings and has a length, and you can drive on it in both directions. You can get from each crossing to every other one.

Each night, a sweeping car starts at its garage at one of the crossings, drives along every street at least once, and comes back to the garage. One drive along a street is enough to clean it, but the car may use streets more often to get somewhere.

How long is the shortest round?

## Input

The first line has `n` and `m`. Each of the next `m` lines has three numbers `a`, `b` and `l`. A street with the length `l` joins the crossings `a` and `b`. Two crossings can be joined by more than one street.

## Output

Print the length of the shortest round.

## Limits

- `2 ≤ n ≤ 100`
- `1 ≤ m ≤ 2,000`
- `1 ≤ a, b ≤ n`, and `a` and `b` are different
- each length is from `1` to `1,000,000`
- at most `16` crossings have an odd number of streets
