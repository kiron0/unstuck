---
title: A horse for every rider
level: hard
topic: matching
added: 2026-12-31T19:24:00+06:00
summary: Not every rider gets along with every horse. Send as many pairs as possible on the trail, with thousands of both.
time: 3
memory: 256
samples: 2
notes:
  - Rider 1 takes horse 1, and rider 2 takes horse 2. Rider 3 only gets along with horse 2, so two pairs are the most.
  - All three riders find a horse, for example 1 with 2, 2 with 3 and 3 with 1.
hints:
  - Give each rider any free horse that fits. Some riders are left over. Can one of them still get a horse if others change theirs?
  - A chain of changes starts at a rider without a horse and ends at a free horse. With one search for each such chain, how many steps do you need in the worst case?
  - Do many chains in one round. First find the length of the shortest chains with one search in waves from all free riders. Then take chains of exactly this length, one after another, and never look at the same wish twice in a round. Only a few hundred rounds are needed, even in the worst case.
quiz:
  options: [network-flow, greedy, graphs]
  tell: >-
    Two groups and a list of possible pairs, each one used at most once. The size asks for the fast version, which looks for many short chains in the same round.
thinking:
  limits: >-
    There are up to 50,000 riders, 50,000 horses and 200,000 possible pairs. One search for each rider can take 10,000,000,000 steps in the worst case. A round that looks at each pair once costs 200,000 steps, and about 450 rounds are the worst that can happen. In real cases, there are fewer than 20.
  slow: >-
    For each rider, search for a chain of changes, and carry it out. This is right and short, but there are inputs in which each search walks through nearly everything.
  pattern: >-
    Short chains are cheap and many of them can be used at the same time. Long chains only appear at the end, when few riders are left. So always use the shortest chains, and use as many of them as possible in one go.
  build: >-
    Repeat rounds until nothing is found. In a round, start a search in waves from all riders without a horse, and give each rider a level. Then start a walk from each free rider. It goes from a rider to a horse of the wish list, and from there to the rider who has it now, but only if the level goes up by one. At a free horse, the chain is complete, and each rider on it takes the next horse. Remember for each rider how far the wish list has been used in this round.
  corners: >-
    Chains can have thousands of riders, so do not use a recursion for the walk. The pointers into the wish lists must start again in every round. A pair can appear twice in the input, and this does no harm. Some riders may have no horse at all that fits.
complexity:
  time: O(p × √n)
  space: O(n + m + p)
  why: A round looks at each of the p pairs at most twice. After about √n rounds, the chains are so long that only about √n more of them can exist.
method:
  name: Many shortest chains in each round
  spot:
    - Largest number of pairs from two groups
    - Both groups are too large for one search each
    - Only possible or not possible, without prices
  steps:
    - Waves from all free items give levels.
    - Walk only from one level to the next.
    - Use each wish at most once in a round.
    - Stop when a round finds no chain.
  why: >-
    A plan has the largest size exactly if no chain is left. If a larger plan exists, put both plans on top of each other. You see separate chains, and one of them starts at a free rider and ends at a free horse. So stopping without a chain is right. Now to the number of rounds. After a round, all shortest chains of this length are blocked, and the next ones are longer. After √n rounds, each chain has more than √n riders. The chains that lead to the best plan share no riders, so there are fewer than √n of them. Each round finds at least one, so fewer than √n rounds follow. This idea is from Hopcroft and Karp.
ways:
  - name: One search for each rider
    time: O(n × p)
    note: The classic way with a few lines. With a quick first round of free horses, it is often fast enough.
  - name: Largest flow
    time: O(p × √n)
    note: Add a source, a sink and roads of size 1. A flow with levels does the same as this method.
  - name: Rounds of shortest chains
    time: O(p × √n)
    note: Safe for every input of this size.
tips:
  - Give each rider a free horse first, if there is one. The first round does this by itself, because all chains have length 1.
  - A pointer into each list, which only moves forward, is a cheap way to look at everything only once.
  - If you know the largest plan, you also get the smallest group of riders and horses that touches every possible pair. Both have the same size.
twists:
  - change: Each pair has a value, and the total should be as large as possible.
    then: Use the method for costs, for example the Hungarian method. Levels are not enough any more.
  - change: Any two people can form a pair, not only a rider and a horse.
    then: Chains can run into circles with an odd number of people. For this, you need the method with blossoms by Edmonds.
  - change: Each horse can carry two riders in a day.
    then: Put each horse on the list twice, or let it have two places.
practice:
  name: Fast Maximum Matching
  url: https://www.spoj.com/problems/MATCHING/
bug:
  hints:
    - In the samples, one round is enough to find the best plan.
    - Rider 1 likes both horses, and rider 2 only likes horse 1. After the first round, where do the pointers into the wish lists stand?
  broken: 'if (pairs === 0) at.fill(0)'
  fixed: 'at.fill(0)'
  why: The pointers are only set back before the first round. A wish that did not help in one round can be useful in the next one, when the levels are different. But the broken version never looks at it again.
---
A farm offers rides on a long trail. Today, `n` riders are there, and the farm has `m` horses.

Not every rider gets along with every horse. The people at the farm have made a list of `p` pairs that fit together. Each rider can take only one horse, and each horse can carry only one rider.

How many riders can go on the trail at the same time?

## Input

The first line has `n`, `m` and `p`. Each of the next `p` lines has two numbers `a` and `b`, which means that rider `a` and horse `b` fit together.

## Output

Print the largest possible number of riders on the trail.

## Limits

- `1 ≤ n, m ≤ 50,000`
- `1 ≤ p ≤ 200,000`
- `1 ≤ a ≤ n`
- `1 ≤ b ≤ m`
