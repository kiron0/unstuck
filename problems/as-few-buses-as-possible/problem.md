---
title: As few buses as possible
level: hard
topic: matching
added: 2026-12-30T02:20:00+06:00
summary: One bus can do several school trips if it gets from one to the next in time. How many buses are needed?
time: 2
memory: 256
samples: 2
notes:
  - One bus does the first trip, needs 10 minutes to get back to place 1, and then does the third trip. The second trip begins too early for it, so it needs a second bus.
  - The trips begin at the same time, so no bus can do two of them.
hints:
  - Suppose that each trip has its own bus. When can you save a bus?
  - You save one bus each time you can say "after trip i, the same bus does trip j". What are the rules for these pairs?
  - Each trip has at most one trip directly after it, and at most one directly before it. So put all trips on the left once and on the right once. You want as many pairs as possible between the two sides.
quiz:
  options: [two-pointers, strings, prefix-sums]
  tell: >-
    Each trip can be followed by at most one other trip, and each trip can follow at most one. You want as many of these links as possible.
thinking:
  limits: >-
    There are up to 500 trips, so there are up to 250,000 possible links. To try all ways to share the trips is hopeless.
  slow: >-
    Go through the trips by their start, and give each one to any bus that can do it, or to a new one. Try all choices.
  pattern: >-
    A plan for the buses is a set of chains. A chain of trips needs one bus, and each link inside a chain saves one. The links are pairs between two groups, so this is a matching.
  build: >-
    For each trip, list all trips that the same bus can do directly after it. Then find the largest matching between "before" and "after". For each trip, try to find a follower. If a follower is already taken, ask the trip that has it to look for another one. The answer is the number of trips minus the number of links.
  corners: >-
    To arrive exactly when the next trip leaves is early enough. The empty drive goes from the end of the first trip to the start of the second one, and the way back can take a different time. A greedy choice, like the closest bus, does not always work.
complexity:
  time: O(n³)
  space: O(n²)
  why: For each of the n trips, the search looks at each possible link at most once. In practice, it is much faster.
method:
  name: Chains from pairs
  spot:
    - Tasks have an order in time, and one worker can do several
    - You want as few workers as possible
    - Whether two tasks fit depends on both of them
  steps:
    - List all pairs in which one task can directly follow the other.
    - Put each task on both sides, once as "before" and once as "after".
    - Find the largest matching.
    - Subtract its size from the number of tasks.
  why: >-
    Take any plan. Each bus with t trips has t - 1 links, so all buses together have n links minus the number of buses. In these links, no trip has two followers and no trip follows two others, so they are a matching. The other way round, take any matching and follow its links. Time always moves forward, so no circle is possible, and the links form chains that cover all trips. Each chain is one bus. So more links always mean fewer buses, and the largest matching gives the best plan.
ways:
  - name: Try all plans
    time: exponential
    note: Good for checking with up to 9 trips.
  - name: Largest matching, trip by trip
    time: O(n³)
    note: Short, and fast enough for 500 trips.
  - name: Matching in rounds
    time: O(n² × √n)
    note: Search for many short ways at the same time (Hopcroft and Karp). Needed for thousands of trips.
tips:
  - If all trips begin and end at the same place, a greedy way with a heap is enough. The places make this task hard.
  - Follow the links from each trip that follows nobody. This prints the plan for each bus.
  - Do not add direct links and chains twice. A link means "directly after", not "some time after".
twists:
  - change: Print the plan for each bus.
    then: Start at each trip without a trip before it, and follow the links of the matching.
  - change: Each empty drive costs money, and you want the cheapest plan with the fewest buses.
    then: Then the links have prices. Use the cheapest flow or the method for the cheapest pairs.
  - change: Two buses may do the same trip, if this helps.
    then: Then also add a link if the way leads through other trips. After that, solve the same task.
practice:
  name: Taxi Cab Scheme
  url: https://open.kattis.com/problems/taxicab
bug:
  hints:
    - In the samples, each road takes the same time in both directions.
    - The bus is where the first trip ended. From where to where does it drive empty?
  broken: 'arrive + minutes[from - 1][to - 1] <= leave ? [other] : [],'
  fixed: 'arrive + minutes[to - 1][from - 1] <= leave ? [other] : [],'
  why: The broken line looks up the drive in the wrong direction. The bus goes from the end of its last trip to the start of the next one, and downhill can be faster than uphill.
---
A school plans `n` trips for one day. Trip `i` leaves at minute `s` from place `a`, and arrives at minute `e` at place `b`.

A bus can do several trips, one after another. After a trip, it drives empty to the start of the next one. It must be there when this trip leaves, or earlier. You have a table with the times for all empty drives. It always shows the fastest way.

In the morning, each bus can wait at any place. What is the smallest number of buses for all trips?

## Input

The first line has `n` and `p`, where `p` is the number of places. Then there are `p` lines with `p` numbers each. Number `y` in line `x` is the time for the empty drive from place `x` to place `y`, in minutes. Each of the next `n` lines has `s`, `e`, `a` and `b` for one trip.

## Output

Print the smallest number of buses.

## Limits

- `1 ≤ n ≤ 500`
- `1 ≤ p ≤ 20`
- each drive takes from `0` to `1,000` minutes, and it takes `0` minutes to stay at the same place
- `0 ≤ s < e ≤ 10,000`
