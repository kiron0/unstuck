---
title: Not the fastest but the next
level: hard
topic: shortest-paths
added: 2027-01-02T21:22:00+06:00
summary: Gates open and close at each square. What is the second smallest time to reach the museum?
time: 1
memory: 256
samples: 2
notes:
  - The fastest way uses 2 streets and takes 6 minutes. With 3 streets, you leave square 1 at minute 0 and the next one at minute 3. At minute 6, the gates are closed, so you wait until minute 10, and arrive at minute 13.
  - There is only one street. So you walk there, back, and there again. You arrive at minute 2, wait until minute 4, arrive at minute 6, wait until minute 8, and arrive at minute 10.
hints:
  - All streets take the same time, and all gates change together. So does your arrival time depend on which streets you take, or only on how many?
  - The more streets you use, the later you arrive. So you need the second smallest number of streets. How much larger than the smallest one can it be?
  - Going back and forth once always adds 2. When can you add only 1? Look at a street that does not bring you closer to the museum.
quiz:
  options: [graphs, queues, dynamic-programming]
  tell: >-
    Travel times from one place to another are asked, although all streets are equal and a search in waves is enough.
thinking:
  limits: >-
    There are up to 100,000 squares and 200,000 streets, so each street should be looked at only a few times.
  slow: >-
    Find out for 1, 2, 3 and more streets where you can be after exactly so many streets, until the museum is there for the second time.
  pattern: >-
    The gates make the clock complicated, but they are the same for everybody. So first count the streets, and use the clock only at the end.
  build: >-
    Search in waves from square 1 and also from the museum. This gives two distances for each square. Let best be the smallest number of streets. Now look at each street from a to b in both directions. If the distance from square 1 to a, plus the distance from b to the museum, is equal to best, then the way over this street has best + 1 streets. If there is such a street, the second number is best + 1, and otherwise it is best + 2. Then walk this number of streets with a clock. Before each street, wait until the gates are open, if they are closed.
  corners: >-
    If you arrive in the moment when the gates close, you have to wait. If you arrive in the moment when they open, you can go on. After you arrive at the museum, no more waiting is added. You may pass the museum and come back later.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: There are two searches in waves, one look at each street, and a walk with at most n + 1 steps.
method:
  name: One or two more than the shortest way
  spot:
    - The second best way is asked
    - All links have the same length
    - Places can be visited again
  steps:
    - Measure from both ends.
    - Look for a street that wastes one step.
    - Otherwise waste two by going back.
    - Turn the steps into time.
  why: >-
    First the clock. Two people who used the same number of streets arrive at the same time, because both wait in the same moments. And one more street always means a later arrival. So the order of the times is the order of the numbers of streets. Now the number. A walk can go over its first street, back, and again, so best + 2 is always possible. Look at a walk with best + 1 streets, and at the distance to the museum after each street. It changes by at most 1 each time, and it must fall from best to 0 in best + 1 steps. So it falls each time except once, and there it stays the same. Before this street from a to b, the walk was on a shortest way, and behind it too. So the two distances add up to best, and the test finds this street. The other way round, each street that passes the test gives a walk with best + 1 streets.
ways:
  - name: Exactly k streets for each k
    time: O(n × m)
    note: Good for testing with few squares.
  - name: Two smallest numbers for each square
    time: O(n + m)
    note: One search in waves, where each square may be entered twice with different numbers.
  - name: Search from both ends
    time: O(n + m)
    note: Two normal searches and one look at each street.
tips:
  - If a rule is the same for everybody, it cannot change who is first. Leave it for the end.
  - Distances from both ends tell you for each link how good the best way over it is.
  - Check what happens exactly in the moment when something opens or closes.
twists:
  - change: Each street has its own walking time, and there are no gates.
    then: Use Dijkstra, and keep the two smallest different times for each square.
  - change: You may not visit any square twice.
    then: This is much harder. Take the shortest way, forbid one of its streets after the other, and search again each time.
  - change: You want to know how many walks have the second smallest time.
    then: Count the ways for both numbers of streets at each square during the search.
practice:
  name: Second Minimum Time to Reach Destination
  url: https://leetcode.com/problems/second-minimum-time-to-reach-destination/
bug:
  hints:
    - In the samples, each street is given in the direction in which you would use it.
    - Take the streets "1 2", "3 1" and "2 3", and the museum at square 3. Then try again with "1 3", "2 1" and "3 2". Can you read each street in both directions?
  broken: 'const isLonger = streets.some(([a, b]) => fromStart[a] + toMuseum[b] === best)'
  fixed: 'const isLonger = streets.some(([a, b]) => fromStart[a] + toMuseum[b] === best || fromStart[b] + toMuseum[a] === best)'
  why: You can walk each street in both directions, but it is given only once. The broken line looks at only one of them.
---
A town has `n` squares and `m` streets between them. Walking through a street takes `t` minutes, and you can use each street in both directions.

Each square has gates, and all gates in the town change at the same moments. At minute 0, they open. After `c` minutes they close, after `c` more minutes they open again, and so on. You can enter a square at any time. But you can leave it only while the gates are open, and then you must go on at once. If they are closed, you wait until they open. In the moment when they close, it is already too late.

You start at square 1 at minute 0 and want to go to the museum at square `n`. You can visit squares and use streets more than once, and you may also pass the museum and come back to it.

Among all possible arrival times at the museum, print the second smallest one. It must be larger than the smallest one.

## Input

The first line has `n`, `m`, `t` and `c`. Then `m` lines follow with the two squares of a street.

## Output

Print the second smallest arrival time in minutes.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ m ≤ 200,000`
- `1 ≤ t, c ≤ 1,000`
- each street joins two different squares, and no street is given twice
- you can reach every square from square 1
