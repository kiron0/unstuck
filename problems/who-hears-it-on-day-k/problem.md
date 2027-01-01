---
title: Who hears it on day k?
level: medium
topic: trees
added: 2027-01-01T02:22:00+06:00
summary: A secret moves from friend to friend, one step each day. Who hears it on one certain day?
time: 3
memory: 256
samples: 2
notes:
  - On day 1, the friends 2, 4 and 5 of person 1 hear it. On day 2, it comes to 3 and 6.
  - On day 2, the last person hears it. On day 3, nobody new is left.
hints:
  - Who knows the secret after one day? And who hears it on the second day for the first time?
  - Go on day by day, with all new people of a day as one group. How do you make sure that the secret does not walk back?
  - There are no circles in this network. So the only friend who already knows the secret is the one who told it. Store with each person who told them, and skip this one.
quiz:
  options: [graphs, queues, shortest-paths]
  tell: >-
    A network with n - 1 links and no circles, seen from any of its points. All points at the same distance come in one wave.
thinking:
  limits: >-
    There are up to 200,000 people. The network can be one long chain, so a recursion can be 200,000 levels deep. Waves with lists have no such problem, and each friendship is looked at twice.
  slow: >-
    For each person, find the way to the start on its own, and count the steps. This takes n² steps for a long chain.
  pattern: >-
    The day on which a person hears the secret is the distance from the start. In a network without circles, there is only one way between two people, so the first way that you find is already the right one.
  build: >-
    Make a list of friends for each person. Start with a wave that has only the first person. Repeat k times. For each person in the wave, add all friends to the next wave, except the one who told the secret. After k rounds, sort the people in the wave and print them.
  corners: >-
    For k = 0, the answer is the start person alone. If k is larger than all distances, the wave becomes empty, and you print a minus sign. Then you can stop at once.
complexity:
  time: O(n × log n)
  space: O(n)
  why: Each person is in only one wave, and each friendship is seen from both sides. Only sorting the last wave costs a little more.
method:
  name: Waves that never walk back
  spot:
    - A tree, but the start is anywhere in it
    - All points with an exact distance are asked for
    - Up and down the tree both count as a step
  steps:
    - Store all neighbours, not only the children.
    - Begin with a wave of one point.
    - Move to all neighbours except the one you came from.
    - Stop after k waves.
  why: >-
    The first wave holds everybody with the distance 0, and this is only the start. Suppose that a wave holds exactly the people with distance d. A person with distance d + 1 has a friend with distance d on the only way to the start, so this person is added to the next wave. All other friends of people in the wave have the distance d - 1, and in a network without circles, each person has exactly one friend like this, the one who told the secret. This one is skipped. So the next wave holds exactly the people with distance d + 1, and nobody is in it twice.
ways:
  - name: Ask each person alone
    time: O(n²)
    note: Search from every person to the start. Good for testing.
  - name: Go down, then up
    time: O(n)
    note: In a tree with a fixed top, look at the branch below the start, and then step up and look into the other branches with fewer steps left. This needs no list of all friends, but more care.
  - name: Waves from the start
    time: O(n)
    note: Short, and it works from any point.
tips:
  - A tree has no real top. If a task starts somewhere in the middle, treat the tree as a network and forget about up and down.
  - In a tree, remembering where you came from is enough. In a network with circles, you need a mark for each visited point.
  - In TypeScript, sort() without a rule compares numbers as texts. Always write sort((a, b) => a - b).
twists:
  - change: There are circles in the network.
    then: Mark everybody who already knows the secret, and skip all of them.
  - change: You get many questions with other starts and other days.
    then: Counting the people at distance k for many starts needs a split at the centre of the tree.
  - change: Each friendship needs a different number of days.
    then: Add up the days on the way. In a tree, one walk is still enough, but the waves do not come in order any more.
practice:
  name: All Nodes Distance K in Binary Tree
  url: https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/
bug:
  hints:
    - In the samples, there are fewer than 10 people.
    - The people 2 and 10 hear the secret on the same day. In which order does your code print them?
  broken: 'return wave.length ? wave.map(([person]) => person).sort().join(" ") : "-"'
  fixed: 'return wave.length ? wave.map(([person]) => person).sort((a, b) => a - b).join(" ") : "-"'
  why: Without a rule, sort compares the numbers as texts, and as a text, 10 comes before 2.
---
In a club, there are `n` people and `n - 1` friendships. Everybody is connected to everybody else over a chain of friends, and there is exactly one such chain for each two people.

On day 0, person `s` learns a secret and cannot keep it. On the next day, `s` tells it to all friends. Each person who hears it for the first time tells it to all of their friends one day later, and so on.

Who hears the secret for the first time on day `k`?

## Input

The first line has `n`, `s` and `k`. Each of the next `n - 1` lines has two numbers `a` and `b`, which means that `a` and `b` are friends.

## Output

Print the numbers of all these people in one line, from small to large. If there is nobody, print `-`. On day 0, only `s` hears the secret.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ s ≤ n`
- `0 ≤ k ≤ n`
