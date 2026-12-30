---
title: One fair at a time
level: medium
topic: heaps
added: 2026-12-30T00:20:00+06:00
summary: Each fair needs some coins before you can take part, and then it pays a profit. How rich can you get with k fairs?
time: 3
memory: 256
samples: 2
notes:
  - With 5 coins, only the second and the fourth fair are open to you. Take the second one, and you have 12. Now you can afford the first fair, which brings 20 more.
  - You cannot afford any fair, so you keep your 3 coins.
hints:
  - You never lose coins at a fair. So which fairs stay open after you have taken part in one?
  - Among all fairs that you can afford now, which one would you take? Is there any reason to take one with a smaller profit first?
  - Sort the fairs by the coins that they need. Whenever you have more coins, put all newly open fairs into a heap that gives you the largest profit first.
quiz:
  options: [strings, trees, prefix-sums]
  tell: >-
    Again and again, you need the largest value of a group, and between these moments the group gets new members.
thinking:
  limits: >-
    There are up to 200,000 fairs, and you may take part in just as many. To look at all fairs in each round takes 40 billion steps.
  slow: >-
    In each round, go through all fairs, and take the open one with the largest profit.
  pattern: >-
    The group of open fairs only grows, except for the ones that you take yourself. In each round, you need its largest profit. This is what a heap is for.
  build: >-
    Sort the fairs by the coins that they need, and keep a pointer to the first one that is still closed. In each round, move the pointer on while you have enough coins, and put the profits into the heap. Then take the largest profit out, and add it to your coins. Do this at most k times.
  corners: >-
    If the heap is empty, no fair is open, and this will not change any more, so stop. You need at least c coins, so exactly c is enough. The coins can grow to about 200 trillion, which is too much for 32 bits.
complexity:
  time: O(n log n)
  space: O(n)
  why: You sort once. Each fair goes into the heap once and comes out at most once.
method:
  name: Open the doors, then take the best
  spot:
    - Things become available when a value has grown enough
    - What you take makes this value larger
    - You want the best one of all that are available
  steps:
    - Sort everything by the value that opens it.
    - Put all open items into a heap.
    - Take the best one, and update the value.
    - Repeat this until you are done or the heap is empty.
  why: >-
    Compare your way with any other best plan, and look at the first round where they differ. You take the largest open profit P, and the plan takes Q, which is not larger. If the plan takes P later, swap the two. If it never takes P, put P in the place of Q. In both cases, the plan has at least as many coins after each round as before, so all its later fairs are still open. So your choice is always part of a best plan.
ways:
  - name: Look at all fairs in each round
    time: O(k × n)
    note: Fine for up to a few thousand fairs.
  - name: Two heaps
    time: O(n log n)
    note: One heap has the closed fairs by coins, and the other one has the open fairs by profit.
  - name: Sort, and use one heap
    time: O(n log n)
    note: The closed fairs only need an order, so sorting once is enough.
tips:
  - If your language only has a heap for the smallest value, put in the negative profits.
  - A greedy choice is safe here because coins are never lost. If a fair cost money, a cheap one could be better than a rich one.
  - Do not sort by profit. The richest fair may stay closed forever.
twists:
  - change: Each fair costs c coins, and pays p coins at the end.
    then: Now a fair can close others, and the greedy choice fails. If you must finish all of them, compare neighbours to find an order.
  - change: Print the fairs in the order in which you take them.
    then: Put the numbers of the fairs into the heap together with their profits.
  - change: How few fairs do you need to get at least x coins?
    then: Do the same, and stop as soon as you have x coins. The greedy way is ahead after every round.
practice:
  name: IPO
  url: https://leetcode.com/problems/ipo/
bug:
  hints:
    - In the samples, you never have exactly as many coins as a fair needs.
    - A fair needs 10 coins, and you have 10. Can you take part?
  broken: 'while (next < n && fairs[next][0] < coins) push(open, -fairs[next++][1])'
  fixed: 'while (next < n && fairs[next][0] <= coins) push(open, -fairs[next++][1])'
  why: The broken line keeps a fair closed if you have exactly the coins that it needs. Sometimes this is the only fair that would open all the others.
---
You sell pancakes from a small cart. You have `w` coins, and there are `n` fairs where you could sell.

To take part in a fair, you must show that you have at least `c` coins. You keep them, but without them you do not get a place. At the end of the fair, you have earned `p` more coins.

You can choose the fairs and their order freely. But you go to one fair at a time, to each fair at most once, and to at most `k` fairs in total. What is the largest number of coins that you can have at the end?

## Input

The first line has `n`, `k` and `w`. Each of the next `n` lines has `c` and `p` for one fair.

## Output

Print the largest number of coins.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- `0 ≤ w, c, p ≤ 1,000,000,000`
