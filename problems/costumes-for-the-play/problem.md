---
title: Costumes for the play
level: hard
topic: matching
added: 2026-12-29T21:17:00+06:00
summary: Each actor needs one costume, and each pair has its own sewing time. Which choice needs the least time in total?
time: 3
memory: 256
samples: 2
notes:
  - Actor 1 takes costume 2 and actor 2 takes costume 1, for 3 + 2 = 5 minutes. Costume 3 is not used.
  - Each costume has only one actor here. Actor 1 takes costume 3, actor 2 takes costume 1, and actor 3 takes costume 2.
hints:
  - Give each actor the costume with the shortest time. When does this fail?
  - Add the actors one by one. A new actor may want a costume that is taken. Then its owner must change to another one, and maybe the next owner as well. Which chain of changes costs the least?
  - Give each costume a price, so that each actor has a costume that is best for them at these prices. If the new actor cannot get a free one among the best ones, raise the prices of the wanted costumes just enough that another costume becomes equally good.
quiz:
  options: [prefix-sums, strings, bits]
  tell: >-
    Two groups are paired, each one at most once, and each pair has its own cost. The sum over all pairs should be as small as possible.
thinking:
  limits: >-
    With 300 actors and 300 costumes, there are far too many ways to pair them. But 300 × 300 × 300 is only 27 million.
  slow: >-
    Try each order of costumes. A table over all sets of costumes is better, but it only works for about 20 of them.
  pattern: >-
    Pairs with costs are a classical task, known as the assignment problem. The Hungarian method adds one actor after another and always keeps the best solution so far. Prices show quickly which costumes are worth looking at.
  build: >-
    Each actor has a number and each costume has one, and their sum is never larger than the sewing time of the pair. A pair is tight if it is equal. Only tight pairs are used. For a new actor, search from this actor. For each costume that is not reached yet, remember the smallest gap to a tight pair. Take the costume with the smallest gap, and change the numbers by this gap, so that the pair gets tight. If the costume is free, move all changes back along the way. If not, go on with its owner.
  corners: >-
    There can be more costumes than actors, and some are left over. The gaps must be remembered from step to step, or the method gets slower by a factor of 300. After a change of numbers, all remembered gaps get smaller by the same amount. The numbers of the costumes are 0 or negative, and this is fine.
complexity:
  time: O(n² × m)
  space: O(n × m)
  why: Each new actor takes at most n steps, and each step looks at all m costumes once.
method:
  name: Add one at a time and keep prices
  spot:
    - Each item of one side gets one item of the other side
    - Each pair has a cost, and the total should be smallest
    - Up to some hundred items on each side
  steps:
    - Keep numbers for both sides whose sum is never above the cost.
    - Pair only where the sum is exactly the cost.
    - For a new item, reach out to the smallest gap again and again.
    - Change the numbers by this gap, until a free item is found.
    - Move the pairs along the way.
  why: >-
    Take any way to dress all actors. Its time is at least the sum of the numbers of all actors and all used costumes, because no pair is below its sum. Unused costumes have the number 0, and all others are 0 or less. So the sum of all numbers is a lower limit for each solution. In the end, all pairs of the method are tight, and costumes with a number below 0 are all in use. So its time is exactly this limit, and nothing can be better.
ways:
  - name: Try all orders
    time: O(m!)
    note: Only for checking.
  - name: One result for each set of costumes
    time: O(2ᵐ × m)
    note: Short, and fine for up to 20 costumes.
  - name: Cheapest flow
    time: O(n² × m)
    note: The same idea with a general tool. Slower in practice, but it can also handle other rules.
  - name: The Hungarian method
    time: O(n² × m)
    note: About 25 lines, and very fast.
tips:
  - For the largest sum, change the sign of all numbers.
  - To forbid a pair, give it a very high time. If such a pair is used in the end, there is no solution.
  - Compute the total from the pairs, and not from the numbers. Then a mistake in the numbers is easier to find.
twists:
  - change: Only the longest sewing time should be as small as possible.
    then: Search for this time in halves, and test with a simple pairing without costs.
  - change: One tailor can work for two actors.
    then: Put each tailor into the list twice.
  - change: An actor can also play without a costume, for a fee.
    then: Add one more costume for each actor, with the fee as its time.
practice:
  name: Task Assignment
  url: https://cses.fi/problemset/task/2129
bug:
  hints:
    - In the samples, no costume has got a new number before it is looked at again.
    - Two actors have already fought for a costume. Is the gap for the next actor still only the sewing time minus the number of the actor?
  broken: 'const gap = minutes[owner - 1][costume - 1] - share[owner]'
  fixed: 'const gap = minutes[owner - 1][costume - 1] - share[owner] - price[costume]'
  why: The broken line forgets the number of the costume. It is below 0 if others wanted the costume before, so the real gap is larger, and the method takes a costume that is too expensive.
---
A theatre has `n` actors and `m` costumes. Each actor needs one costume for the play, and no costume can be worn by two actors.

Most costumes do not fit right away. For each actor and each costume, the tailor knows how many minutes of sewing it takes.

What is the smallest number of minutes in total, so that each actor has a costume that fits?

## Input

The first line has `n` and `m`. Each of the next `n` lines belongs to one actor. It has `m` numbers, the minutes for each costume.

## Output

Print the smallest total number of minutes.

## Limits

- `1 ≤ n ≤ m ≤ 300`
- each number of minutes is from `0` to `1,000,000`
