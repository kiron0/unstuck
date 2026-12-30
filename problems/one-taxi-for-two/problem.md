---
title: One taxi for two
level: medium
topic: shortest-paths
added: 2026-12-31T02:30:00+06:00
summary: Two friends go to the same concert. They can meet somewhere and share a taxi from there. What do they pay at least?
time: 2
memory: 256
samples: 2
notes:
  - They meet at place 3. The ways to it cost 2 and 3, and the shared way to place 5 costs 4. Place 5 itself would cost 6 + 7 = 13 without sharing.
  - Each friend goes alone, for 3 and for 2. The roads never bring them together earlier for a good price, so they meet at the concert.
hints:
  - Suppose that somebody tells you the meeting place. How do you find the smallest price then?
  - You need three cheapest ways, from each friend to the meeting place and from there to the concert. How many searches do you need to know these for all places at once?
  - Three. One from each friend and one from the concert, because the roads can be used in both directions. Then add up the three prices for each place and take the smallest sum.
quiz:
  options: [trees, union-find, dynamic-programming]
  tell: >-
    Roads have prices, and you need cheapest ways from a few fixed points to all places. The meeting place joins these ways.
thinking:
  limits: >-
    There are up to 50,000 places and 100,000 roads. One search for each possible meeting place would be 50,000 searches. Three searches take well below a second.
  slow: >-
    For each place, start a search from it and add up the prices to both friends and to the concert. This is right, and it is fine for about 1,000 places.
  pattern: >-
    Only three points are fixed. A search from a fixed point gives the prices to all places, so the unknown place in the middle costs nothing extra.
  build: >-
    Write one function that finds the cheapest price from a start to all places with a heap. Call it for both friends and for the concert. Go over all places and add the three prices. Keep the smallest sum, and replace it only by a smaller one, so that the first place wins.
  corners: >-
    The meeting place can be the start of one of the friends, or the concert itself if sharing does not help. The friends can start at the same place. The sums can be up to 150,000,000,000, which is too much for 32 bits.
complexity:
  time: O((n + m) log n)
  space: O(n + m)
  why: Each of the three searches takes (n + m) log n steps. Trying all meeting places is a single walk.
method:
  name: Search from every fixed point
  spot:
    - Ways from several points come together
    - The place where they meet is not known
    - Only a few points are fixed
  steps:
    - Search once from each fixed point.
    - Use reversed roads for points where ways end.
    - Add up the results for each place.
    - Take the best place.
  why: >-
    Look at a best plan. From some place on, the friends ride together until the concert. Before this place, each one goes alone, and the three parts do not influence each other. So each part must be a cheapest way, and its price is found by one of the three searches. The plan costs exactly the sum for this place, so our smallest sum is not larger than the best plan. The other way round, each sum belongs to a real plan, so it is not smaller either.
ways:
  - name: One search for each meeting place
    time: O(n × (n + m) log n)
    note: Good for testing on small maps.
  - name: States with a set of friends
    time: O(2ᵏ × (n + m) log n)
    note: A table over places and sets of friends who have met. It works for k people who all share.
  - name: Three searches
    time: O((n + m) log n)
    note: The shortest way for two people.
tips:
  - When an unknown point lies in the middle, search from all fixed points and try each middle at the end.
  - If roads were one-way, the search from the concert would have to use them backwards. Decide this before you code.
  - Skip old entries when you take them from the heap. If the stored price is already lower, the entry is out of date.
twists:
  - change: The roads are one-way.
    then: Keep a second list with all roads turned around, and use it for the search from the concert.
  - change: A shared taxi costs a bit more than one for a single person.
    then: Multiply the prices of the last search by this factor.
  - change: Three friends start at different places, and any two of them can also meet first.
    then: Use a table over places and sets of friends, and join two sets at a place.
practice:
  name: Minimum Weighted Subgraph With the Required Paths
  url: https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths/
bug:
  hints:
    - In the first sample, both friends have to leave their start before they meet.
    - Can one of them simply wait at the start?
  broken: 'if (total >= cheapest || place === first || place === second) continue'
  fixed: 'if (total >= cheapest) continue'
  why: The broken line thinks that the friends must meet at a new place. But one friend can wait at the start until the other one arrives. If this is the best plan, it is missed.
---
In a region, there are `n` places with the numbers 1 to `n`, and `m` roads between them. Each road joins two places and can be used in both directions. A taxi takes a fixed price for each road, no matter whether one or two people sit in it.

Two friends start at the places `a` and `b` and want to go to a concert at place `c`. Each one can take a taxi. If they meet somewhere, they can share one taxi from there to the concert.

What is the smallest price for both together, and where should they meet?

## Input

The first line has `n` and `m`. The second line has `a`, `b` and `c`. Each of the next `m` lines has a road with three numbers, the places at its ends and the price. You can get from every place to every other one.

## Output

Print the smallest price and the place from which they share a taxi. If several places give the smallest price, print the smallest number. If it is best not to share, they meet at place `c`.

## Limits

- `2 ≤ n ≤ 50,000`
- `1 ≤ m ≤ 100,000`
- each price is from `1` to `1,000,000`
