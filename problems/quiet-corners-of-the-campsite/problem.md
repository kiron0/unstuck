---
title: Quiet corners of the campsite
level: hard
topic: network-flow
added: 2027-01-02T13:16:00+06:00
summary: Each tent can stand on some places in a row. Spread the tents so that the noise is as low as possible.
time: 1
memory: 256
samples: 2
notes:
  - Put the first tent on place 1, the second one on place 2 and the third one on place 3. Then there are three places with one tent, and the noise is 1 + 1 + 1 = 3.
  - Both tents only like place 2. So the noise is 2 × 2 = 4.
hints:
  - There are already 3 tents on a place. By how much does the noise grow if one more tent comes? And if there are 5 tents?
  - Put up the tents one after the other. If a new tent only fits on crowded places, a tent that is already there could move. And this tent could push out another one. Where can such a chain end?
  - Only the place at the end of a chain gets one more tent. So which of all the places that you can reach is the best one?
quiz:
  options: [matching, greedy, heaps]
  tell: >-
    Each new item can push others along a chain, and only the end of the chain has a price. This is a cheapest way through a network.
thinking:
  limits: >-
    There are up to 200 tents and 200 places. Trying all ways to spread them is hopeless. But one search over all tents and places takes at most 40,000 steps, and one search for each tent is enough.
  slow: >-
    Try each allowed place for each tent, and compute the noise at the end.
  pattern: >-
    One more tent on a place with c tents adds 2 × c + 1 to the noise. So it is always best to end a chain on the emptiest place.
  build: >-
    Put up the tents one by one. For a new tent, start a search with all places in its range. From each place, look at the tents that stand there now. Each of them could move to any place in its own range, so add these places too, and remember which tent would move there. Among all places that were found, take one with the fewest tents. Then go back along the chain, and move each tent one step. At the end, add up the squares of the numbers of tents.
  corners: >-
    The new tent itself can stay on its first place, and then nobody moves. Many tents can have the same range. Places without a tent do not add any noise. A tent never has to move if the first place is the emptiest one that can be reached.
complexity:
  time: O(n² × p)
  space: O(n + p)
  why: For each of the n tents, the search looks at each tent once and at each of its p places.
method:
  name: Chains to the emptiest place
  spot:
    - Each item must go to one of some places
    - Crowded places get more and more expensive
    - Items can still move later
  steps:
    - Add the items one by one.
    - Search all places that a chain can reach.
    - Choose the one with the fewest items.
    - Move the items along the chain.
  why: >-
    Draw a network from each tent to its places, and from each place to a goal. The link from a place to the goal is split into links with the prices 1, 3, 5, 7 and so on, because the first tent on a place adds 1, the second one adds 3, and the squares grow in this way. Since the prices rise, a cheapest plan always uses the cheap links first. So the lowest noise is the price of the cheapest flow with one unit for each tent. It is a known fact that you get a cheapest flow if you send one unit after the other, each time on the cheapest way that is left. On such a way, tents can move for free, and only the last link has a price. So the cheapest way is a chain to the reachable place with the fewest tents. This is exactly what the method does.
ways:
  - name: All choices
    time: O(pⁿ)
    note: Good for testing with about 7 tents and 4 places.
  - name: A ready-made cheapest flow
    time: O(n × links × n)
    note: Build the network with the prices 1, 3, 5 and so on. It works without new ideas, but it needs more code.
  - name: Chains to the emptiest place
    time: O(n² × p)
    note: The same flow without prices, because only the last step costs something.
tips:
  - If each more item costs more than the one before, split the price into steps. A cheapest flow then works.
  - Squares are differences of odd numbers, 1, 3, 5 and so on.
  - Spreading items evenly is good for every price that grows faster and faster, not only for squares.
twists:
  - change: You want the fullest place to have as few tents as possible.
    then: The same plan is the best one for this goal too.
  - change: The places that a tent likes are any list and not a range.
    then: Nothing changes. The search only needs to know which places are allowed.
  - change: Each place has its own price for each tent there, always the same one.
    then: Then the tents do not disturb each other, and each tent just takes its cheapest place.
practice:
  name: Almost Permutation
  url: https://codeforces.com/problemset/problem/863/F
bug:
  hints:
    - In the samples, no tent has to move again.
    - Let the first tent like the places 1 and 2, and the second one only place 1. Where should the first tent go at the end?
  broken: 'const movers: number[] = []'
  fixed: 'const movers = home.flatMap((other, tent) => (other === place ? [tent] : []))'
  why: A tent that stands already must be able to move, if a new tent needs its place. The broken line never moves any tent.
---
On a campsite, there are `p` places in a long row, with the numbers from 1 to `p`. Today, `n` groups come with one tent each. Group `i` wants to stay on a place from `a` to `b`, and likes all these places equally.

More than one tent can stand on the same place. But it gets loud there. If there are `c` tents on a place, this place has the noise `c × c`. The noise of the whole campsite is the sum over all places.

You may choose the place for each tent inside its range. What is the lowest possible noise?

## Input

The first line has `n` and `p`. Then `n` lines follow with `a` and `b`, the range for each tent.

## Output

Print the lowest noise.

## Limits

- `1 ≤ n, p ≤ 200`
- `1 ≤ a ≤ b ≤ p`
