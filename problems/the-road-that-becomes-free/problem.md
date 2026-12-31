---
title: The road that becomes free
level: hard
topic: shortest-paths
added: 2026-12-31T10:20:00+06:00
summary: Each road has a toll, and the council can remove one of them. Which choice helps all regular trips the most?
time: 2
memory: 256
samples: 2
notes:
  - Without a change, the trips cost 7, 9 and 5. If the road between 2 and 3 becomes free, they cost 2, 4 and 0, so 6 together.
  - The only road becomes free. The second trip ends where it begins, so it costs nothing anyway.
hints:
  - You could make each road free in turn and compute everything again. What stays the same when only one road changes?
  - A trip either does not use the free road, and then its old price counts. Or it uses it, and then it has a first part up to the road and a second part after it. Do you know the prices of these parts already?
  - Yes, if you know the cheapest price between all pairs of places before the change. So compute these once. Then each road and each trip needs only a comparison of three sums.
quiz:
  options: [graphs, dynamic-programming, greedy]
  tell: >-
    All prices are lengths of cheapest ways. One changed road splits each way into parts that you already know.
thinking:
  limits: >-
    There are up to 1,000 roads and 1,000 trips. To compute new prices for each road and each trip means 1,000,000 searches. But one search from each of the 500 places is quick, and after that, 1,000,000 comparisons are quick too.
  slow: >-
    For each road, set its toll to 0 and search from the start of each trip. This is right for small towns.
  pattern: >-
    With the free road between u and v, the cheapest way from a to b is one of three. It is the old way, or a to u and then v to b, or a to v and then u to b. The parts do not use the free road, so their old prices are right.
  build: >-
    Run Dijkstra from every place and store all prices in a table. Then take each road in turn. For each trip, take the smallest of the three sums, and add up over all trips. The smallest total over all roads is the answer.
  corners: >-
    The road can be used in both directions, so both sums are needed. A trip can begin and end at the same place and costs nothing. If no trip gains anything from a road, the total stays as it was, so it is never worse. The best road does not have to be the most expensive one.
complexity:
  time: O(n × m log n + m × k)
  space: O(n²)
  why: One search from each of the n places, and then one comparison for each road and each trip.
method:
  name: All old prices first, then the changed road
  spot:
    - One road is changed or added
    - Many pairs of places are asked
    - The change can only make ways shorter
  steps:
    - Compute the price between all pairs.
    - Take each road as the changed one.
    - Compare the old way with both directions through the road.
    - Add up over all trips.
  why: >-
    Look at a cheapest way after the change. If it does not use the free road, its price is the old one. If it does, it uses the road only once, because coming back to the same place would be of no use. So the part before the road and the part after it do not contain it. Their best prices are the old ones, and they are in the table. A sum from the table can also stand for a way that visits a place twice, but such a way really exists, so it is never cheaper than the best one. The smallest of the three sums is therefore exact.
ways:
  - name: Compute everything again for each road
    time: O(m × k × m log n)
    note: Follows the story. Good for testing.
  - name: All pairs with three loops
    time: O(n³ + m × k)
    note: Shorter to write, and fine for up to about 400 places. Good if there are very many roads.
  - name: Dijkstra from each place
    time: O(n × m log n + m × k)
    note: Better here, because there are few roads for each place.
tips:
  - When one thing changes and everything else stays, compute the answers for the old state once. Then look for the place where the change comes in.
  - You need only searches from the starts and ends of trips. With few trips, this saves a lot.
  - The same three sums work if a new road is built, and even if its toll is not 0. Then add the toll to the last two.
twists:
  - change: Two roads can become free.
    then: Take the first road, update the table for all pairs with the three sums, and then try each second road. This is more work, so the town must be smaller.
  - change: A road is closed for repair.
    then: This is harder, because old ways may use it. For each trip, only the roads on its cheapest way matter.
  - change: Each trip may choose its own free road.
    then: Then each trip is a search with one extra state, which says if the free ride is already used.
practice:
  name: Reducing Delivery Cost
  url: https://codeforces.com/problemset/problem/1433/G
bug:
  hints:
    - In the samples, all trips use the free road in the direction in which it is written.
    - The input lists a road as "2 1", and a trip goes from 1 to 2. In which direction does it use the road?
  broken: 'const through = old[a][u] + old[v][b]'
  fixed: 'const through = Math.min(old[a][u] + old[v][b], old[a][v] + old[u][b])'
  why: Each road can be used from both sides. The broken line only knows the way that enters at the first place and leaves at the second one, so trips in the other direction seem to gain nothing.
---
A town has `n` places and `m` roads. Each road connects two places, can be used in both directions, and has a toll. You can get from every place to every other place.

There are `k` people who make a regular trip. Each one goes from one place to another and always takes the cheapest way.

The council wants to remove the toll on exactly one road. After that, all people choose their cheapest way again. What is the smallest total price of all `k` trips that is possible?

## Input

The first line has `n`, `m` and `k`. Each of the next `m` lines has three numbers for one road, the two places and the toll. Each of the last `k` lines has the start and the end of one trip.

## Output

Print the smallest possible total price of all trips.

## Limits

- `2 ≤ n ≤ 500`
- `1 ≤ m, k ≤ 1,000`
- each toll is from `1` to `1,000,000`
- the places have the numbers `1` to `n`, no road connects a place with itself, and there is at most one road between two places
- a trip can begin and end at the same place
