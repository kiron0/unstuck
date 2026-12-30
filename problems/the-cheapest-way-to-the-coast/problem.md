---
title: The cheapest way to the coast
level: hard
topic: shortest-paths
added: 2026-12-30T06:20:00+06:00
summary: Petrol has another price in each village, and the tank is small. What is the least money for the whole trip?
time: 2
memory: 256
samples: 2
notes:
  - Buy 3 litres in village 1 for 15 coins and go to village 2. Buy 7 litres there for 14 coins, which is enough for the road to village 4.
  - The road needs 6 litres, but only 5 fit into the tank.
hints:
  - You are in a village. Is it enough to know the least money that you need to get there? Think of a village with very expensive petrol.
  - It also matters how much petrol you still have. How many different situations are there, if you count village and litres together?
  - There are not many. Treat each pair of village and litres as a point of its own. One step buys one litre here, another step drives along a road. Now you look for the cheapest way through this larger network.
quiz:
  options: [greedy, trees, fast-powers]
  tell: >-
    You want the cheapest way through a network, but the place alone does not describe your situation. So add what is missing to the points.
thinking:
  limits: >-
    There are up to 500 villages, 5,000 roads and 100 litres in the tank. So there are about 50,000 situations and a million steps between them.
  slow: >-
    Try all ways and, in each village, all amounts of petrol that you could buy.
  pattern: >-
    The future depends on the village and on the litres in the tank, and on nothing else. With both together as a point, it is a normal search for the cheapest way.
  build: >-
    Give each pair of village and litres a number. Start in village 1 with 0 litres and no cost. Always take the cheapest open situation from a heap. If there is room in the tank, one more litre costs the price of this village. For each road that the litres are enough for, you get to the other village with fewer litres and at the same cost. The first time that village n comes out of the heap, its cost is the answer.
  corners: >-
    The tank can be filled up to the last litre, and you can arrive with an empty one. A road that needs more than a full tank can never be used. If village n is never reached, print -1. With one village, the answer is 0.
complexity:
  time: O(m × c × log(n × c))
  space: O(n × c + m)
  why: There are n × (c + 1) situations. Each one has at most one step for buying, and each road can be used from up to c + 1 situations in both directions.
method:
  name: Put the missing fact into the point
  spot:
    - Cheapest way, but the place alone is not enough
    - A supply shrinks on the way and can be filled up
    - The missing fact has only a few values
  steps:
    - Say what you need to know to plan the rest.
    - Make a point for each combination.
    - List the steps from one combination to another, with their costs.
    - Run the usual search on these points.
  why: >-
    Two trips that arrive in the same village with the same litres have exactly the same choices from then on. So only the cheaper one matters, and this is what the usual search needs. No step has a negative cost, so the cheapest open situation can never get cheaper later. To buy several litres is the same as buying one litre several times, so single steps are enough. And because each situation is finished only once, the search ends quickly, even if the roads form circles.
ways:
  - name: Repeat until nothing changes
    time: O(n × c × m × c)
    note: Go through all situations and improve them, again and again. Good for checking.
  - name: Search over village and litres
    time: O(m × c × log(n × c))
    note: The usual way. The code is hardly longer than a normal search.
  - name: Buckets for the costs
    time: O(m × c + highest cost)
    note: All costs are small whole numbers, so lists for each cost can replace the heap.
  - name: Only jumps between good villages
    time: O(n² log n)
    note: Buy just enough for the next cheaper village, or fill the tank if there is none in reach. Needed for very large tanks.
tips:
  - Buy one litre at a time. If you add a step for each amount, you get many more steps and no better result.
  - Before you write code, count the situations. Here, these are only 50,000.
  - This trick fits many tasks, for example keys that you carry, free rides that are left, or the time of day.
twists:
  - change: You start with some petrol in the tank.
    then: Begin in the situation with this number of litres.
  - change: You also want to arrive with at least 10 litres.
    then: Take the first situation of village n with enough litres.
  - change: There are many questions with other tanks and other goals.
    then: Run the search for each question, but keep the lists of roads. For a smaller tank, just use fewer situations.
practice:
  name: Full Tank?
  url: https://open.kattis.com/problems/fulltank
bug:
  hints:
    - In the samples, there is always some room left in the tank.
    - A road needs exactly as much petrol as fits into the tank. Can you use it?
  broken: 'if (litres + 1 < tank) reach(state + 1, cost + prices[village])'
  fixed: 'if (litres < tank) reach(state + 1, cost + prices[village])'
  why: The broken line stops one litre too early, so the tank is never full. Then roads that need the full tank look too long.
---
You want to go to the coast on an old moped. There are `n` villages. You start in village `1`, and the coast is in village `n`. Roads connect the villages, and you can use each one in both directions. For each road, you know how many litres of petrol you need for it.

The tank holds at most `c` litres, and it is empty at the start. In each village, you can buy petrol, but only whole litres. Each village has its own price for a litre. You can buy as often as you like, and it does not matter how much petrol is left at the end.

What is the smallest amount of money that you need to get to the coast?

## Input

The first line has `n`, `m` and `c`, the numbers of villages and roads and the size of the tank. The second line has the price of a litre in the villages `1` to `n`. Each of the next `m` lines has two villages and the litres for the road between them.

## Output

Print the smallest amount of money, or `-1` if you cannot get to the coast.

## Limits

- `1 ≤ n ≤ 500`
- `0 ≤ m ≤ 5,000`
- `1 ≤ c ≤ 100`
- all prices and all litres for roads are from `1` to `100`
