---
title: Last team in the snow
level: easy
topic: queues
added: 2026-12-29T11:17:00+06:00
summary: Two teams stand in a ring and throw snowballs in turn. Which team is left at the end, and with how many children?
time: 2
memory: 256
samples: 2
notes:
  - The first red child hits the blue one, and only red children are left.
  - The first child hits the second one, and the third child hits the fourth one. Then the first child has another turn and hits the last blue one.
hints:
  - Follow a few rounds by hand. Which two children matter for the next throw?
  - It is always the next red child and the next blue child. The one whose turn comes earlier hits the other one. So keep both teams in two separate lines.
  - Store for each child the time of the next turn, at first the place in the ring. Compare the first ones of both lines. The earlier one hits the other one and goes to the back of its own line, with its time plus n.
quiz:
  options: [prefix-sums, geometry, fast-powers]
  tell: >-
    Whoever has had a turn waits until all others had theirs. First in, first out.
thinking:
  limits: >-
    There are up to 200,000 children, and each throw takes one child out. So there are fewer than 200,000 throws, but each one must be quick.
  slow: >-
    Walk around the ring for each throw to find the next child of the other team. If one team stands together, each search is long, and all searches need up to 10 billion steps.
  pattern: >-
    Each child waits for the next turn, and the order inside a team never changes. That is a queue. With one queue for each team, both children that matter are always at the front.
  build: >-
    Go through the ring once, and put the place of each child into the queue of the team. While both queues have someone, take the first of each. The smaller time is earlier. Put this child back with the time plus n, and drop the other one. At the end, one queue is empty. Print the other team and the size of its queue.
  corners: >-
    If all children are in one team from the start, nobody throws, and all of them stay. The time after a throw must grow by n. Otherwise a child would throw again before the others had their turn. In an array, use a pointer to the front, because taking away the first item again and again can be slow.
complexity:
  time: O(n)
  space: O(n)
  why: Each throw takes one child out of the ring, and each throw takes one step.
method:
  name: One queue for each side
  spot:
    - People or items take turns in a ring
    - Only the next one of each kind matters
    - Those who are done go to the back
  steps:
    - Give each item the time of its next turn.
    - Put each kind into its own queue.
    - Compare the two front items and carry out the step.
    - Put the one that stays at the back, one full round later.
  why: >-
    In each queue, the times go up from front to back. At the start, they are the places in the ring. A child that throws gets a time that is n later. All times in the queues lie within one round, so this new time is larger than all others, and the order stays right. The child who throws has the earliest time of all, so the next child of the other team in the ring is the one with the earliest time in the other queue.
ways:
  - name: Search the ring for each throw
    time: O(n²)
    note: Short, and fine up to a few thousand children.
  - name: One queue and a counter of open hits
    time: O(n)
    note: Go through the ring again and again. A child with an open hit against its team leaves, and all others add a hit against the other team.
  - name: Two queues with times
    time: O(n)
    note: Easy to read, and the times show who comes first.
tips:
  - In TypeScript, move a pointer in place of shift. In Python, use a deque.
  - Write down the times of both queues for a ring of five children. You will see at once why n is added.
  - The number of children left is the size of the queue, so you do not have to count anything else.
twists:
  - change: Each child can choose freely whom to hit, and plays as well as possible.
    then: The same rule is the best choice. Hitting the next one of the other team takes away the earliest throw of that team.
  - change: There are three teams, and each child hits the next one from any other team.
    then: Use three queues, and compare the front of the two other teams.
  - change: A child must be hit twice before leaving.
    then: Store the number of hits with each child. A child who is hit once keeps its place in the queue.
practice:
  name: Dota2 Senate
  url: https://leetcode.com/problems/dota2-senate/
bug:
  hints:
    - In the samples, one team wins in both the right order of turns and a wrong one.
    - A child has just thrown. When is the next turn of this child?
  broken: 'line.push(time)'
  fixed: 'line.push(time + n)'
  why: The broken line puts the child back with the old time. Then this child seems to be the next one again, although the others have not had their turn yet.
---
Some children stand in a ring in the snow. Each of them is in the red team or in the blue team.

They take turns, one after another around the ring, and after the last child it is the turn of the first one again. A child whose turn it is throws a snowball at the next child of the other team, further along the ring. This child is hit and leaves the ring at once. So a child who has left has no more turns.

The game ends when all children in the ring are in the same team. Which team is it, and how many children are still in the ring?

## Input

The only line has one letter for each child, in the order of their turns. `R` is a child of the red team, and `B` is a child of the blue team.

## Output

Print `Red` or `Blue`, and then the number of children that are still in the ring.

## Limits

- there are from `1` to `200,000` children
