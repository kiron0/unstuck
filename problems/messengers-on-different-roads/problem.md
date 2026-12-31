---
title: Messengers on different roads
level: medium
topic: network-flow
added: 2026-12-31T00:30:00+06:00
summary: Messengers ride from one castle to another, and no two of them may use the same road. How many can you send?
time: 1
memory: 256
samples: 2
notes:
  - Two messengers can ride 1, 2, 4 and 1, 3, 4. A third one finds no free road at castle 1.
  - No road leads to castle 3.
hints:
  - Send one messenger on some way. Now the roads of this way are taken. What can go wrong if you just send the next one on the roads that are left?
  - The first way may use a road that another messenger needs. It would help if you could change your mind later. What does it mean to ride against the direction of a road that is already taken?
  - It means that the other messenger does not use this road, and both swap the rest of their ways. So give each used road a way back. Search for ways again and again until there is none.
quiz:
  options: [shortest-paths, greedy, matching]
  tell: >-
    You want as many ways as possible from one point to another, and each road can be used once. This is a stream through pipes that all have the size 1.
thinking:
  limits: >-
    There are up to 500 castles and 2,000 roads. Each messenger needs a road of their own at the start, so there are at most 2,000 of them. One search takes about 4,500 steps, so all searches need about 10,000,000.
  slow: >-
    Choose some roads to close and check whether castle n can still be reached. The smallest number of roads that cuts it off is the answer. Trying all choices works for about 15 roads.
  pattern: >-
    You do not have to know the right ways from the start. If one more messenger is possible at all, then a search that may give back roads finds it.
  build: >-
    Store each road together with its way back. At first, the road is open and the way back is closed. Search from castle 1 over open connections until you reach castle n, and note over which connection you came to each castle. Then walk back along the way. Close each connection on it, and open the opposite one. Count one messenger and search again. Stop when castle n cannot be reached.
  corners: >-
    Several roads can lead from one castle to the same other one, and each can be used. Roads into castle 1 or out of castle n do not help, but they do no harm. If there is no way at all, the answer is 0.
complexity:
  time: O(k × (n + m))
  space: O(n + m)
  why: Here k is the number of messengers. There is one search for each of them and one last search that fails.
method:
  name: Flow with roads of size 1
  spot:
    - As many separate ways as possible
    - Each connection can be used only once
    - The fewest connections that cut two points apart
  steps:
    - Give each connection a way back that is closed.
    - Search for any way over open connections.
    - Turn around all connections on it.
    - Repeat until no way is left.
  why: >-
    If a new way uses the way back of a road, the new messenger and the old one swap the rest of their ways, and nobody uses this road any more. So after each search, there is a real plan with one messenger more. When the search fails, look at all castles that it reached. Every road that leads out of this group is in use, and no road into the group is in use, because otherwise the search could go on. So the number of messengers equals the number of roads out of the group. Every messenger must use one of these roads, so no plan can have more.
ways:
  - name: Close every choice of roads
    time: O(2ᵐ × (n + m))
    note: The fewest closed roads that cut off the goal give the same number. Good for testing.
  - name: One search for each messenger
    time: O(k × (n + m))
    note: Short, and fast enough here.
  - name: Many ways in one round
    time: O(m × √m)
    note: Sort the castles by distance and send several messengers at once. This is better for very large networks.
tips:
  - Store a road and its way back next to each other in a list. Then their numbers differ only in the last bit, and you get one from the other with XOR 1.
  - The answer is also the smallest number of roads that an enemy must block. If a task asks for one of these numbers, think of the other one.
  - Stop the search as soon as the goal is reached. It changes nothing in the result.
twists:
  - change: No two messengers may come through the same castle.
    then: Split each castle into an entry and an exit with one road between them.
  - change: You also want to print the ways.
    then: Start at castle 1 and follow used roads. Mark each one, so that it belongs to one messenger only.
  - change: All messengers together should ride as few roads as possible.
    then: Take the cheapest way in each search. A way back then gives the cost back.
practice:
  name: Distinct Routes
  url: https://cses.fi/problemset/task/1711
bug:
  hints:
    - In the samples, no messenger has to change the way of another one.
    - The shortest way can block two longer ways at once. What must be possible then?
  broken: 'open[road ^ 1] = 0'
  fixed: 'open[road ^ 1] = 1'
  why: The broken line never opens the way back. So a road that is used once can never be given back, even if another plan is better. The answer then depends on the first ways that the search finds.
---
A king wants to send a message from castle 1 to castle `n`. Some messengers might be caught on the road, so several of them ride at the same time. To make sure that one blocked road stops only one messenger, no road may be used by more than one of them.

The castles have the numbers 1 to `n`. There are `m` roads, and each one can be used only in one direction. Several roads can lead from one castle to the same other castle. Messengers may meet in a castle.

What is the largest number of messengers that the king can send?

## Input

The first line has `n` and `m`. Each of the next `m` lines has two numbers `a` and `b`, for a road from castle `a` to castle `b`.

## Output

Print the largest number of messengers.

## Limits

- `2 ≤ n ≤ 500`
- `1 ≤ m ≤ 2,000`
- `a` and `b` are different
