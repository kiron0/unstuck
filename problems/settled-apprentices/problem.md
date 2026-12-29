---
title: Settled apprentices
level: medium
topic: matching
added: 2026-12-29T11:17:00+06:00
summary: Apprentices and workshops all have a list of wishes. Pair them so that nobody finds a better place together.
time: 2
memory: 256
samples: 2
notes:
  - Apprentices 1 and 3 both want workshop 2 most, and it prefers apprentice 3. Apprentice 1 then asks workshop 1, which prefers apprentice 1 to apprentice 2. So apprentice 2 is not wanted there, and not at workshop 2 either, and goes to workshop 3.
  - Both apprentices get their first wish. The workshops would like it the other way round, but no apprentice wants to leave.
hints:
  - Let one apprentice after another ask for a place. What should a workshop do if a second apprentice asks, whom it likes more?
  - A workshop always keeps the apprentice it likes most so far, and sends the other one away. That one then asks the next workshop on the list. No apprentice ever asks the same workshop twice.
  - Keep a list of apprentices without a place. Take one of them, and look at the next wish. Prepare for each workshop a table with the place of each apprentice on its list, so that you can compare two apprentices at once.
quiz:
  options: [geometry, prefix-sums, two-pointers]
  tell: >-
    Two groups of the same size must be paired, and both sides have wishes. The question is not how many pairs there are, but whether a pair would like to leave.
thinking:
  limits: >-
    There are up to 500 apprentices and 500 workshops, so the lists have 500,000 numbers. You can read each wish about once, but not much more.
  slow: >-
    Try all ways to pair them, and test each one. For 10 apprentices, there are already 3.6 million ways.
  pattern: >-
    Nobody has to decide for good at once. If a workshop can still change to a better apprentice, each early choice is safe. So let one side ask and the other side only keep the best offer. This is known as the Gale-Shapley algorithm.
  build: >-
    For each workshop, turn its list around, so that you know the place of each apprentice on it. Put all apprentices on a list of free ones. Take one, and let them ask the next workshop on their list. If it has no apprentice, or likes the new one more, it takes the new one, and the old one is free again. If not, the new one stays free. Go on until nobody is free.
  corners: >-
    The side that asks gets the best result it can have, so the apprentices must ask, and not the workshops. A list of wishes and a list of places are different things. If the list starts with 3, then apprentice 3 has place 1, and not the other way round.
complexity:
  time: O(n²)
  space: O(n²)
  why: Each apprentice asks each workshop at most once, and each question takes one step.
method:
  name: Ask, and keep the best offer
  spot:
    - Two groups are paired, and both sides have an order of wishes
    - A result is bad if two people would both like to change
    - One side should get the best possible result
  steps:
    - Prepare a table of places for the side that is asked.
    - Let a free person ask the next one on their list.
    - Let the other side keep the better offer and send the other person away.
    - Go on until nobody is free.
  why: >-
    A workshop that has been asked once always has an apprentice, and only changes to a better one. If an apprentice likes some workshop more than the final one, they have asked there before and were sent away for somebody better. So this workshop does not want to change. For the best result, look at the first time an apprentice is sent away by a workshop that they could have in some settled plan. The one who took this place likes it at least as much as all places they could ever have, and the workshop likes them more. Both would leave that plan, so it was not settled.
ways:
  - name: Test all ways to pair them
    time: O(n! × n²)
    note: Up to about 8 apprentices.
  - name: Start anywhere, and repair pairs that would leave
    time: may never end
    note: Repairs in a bad order can go round in a circle.
  - name: Ask, and keep the best offer
    time: O(n²)
    note: As fast as reading the input. The order of the free apprentices does not change the result.
tips:
  - Decide first which side should get the better result. That side asks.
  - Build the table of places once. Searching in the lists again and again makes the program n times slower.
  - To check a result, go through each apprentice and all workshops that they like more. None of these may like the apprentice more than its own.
twists:
  - change: A workshop can take several apprentices.
    then: Let it keep the best ones up to its limit, for example in a heap with the worst one on top.
  - change: Some apprentices do not want to go to some workshops at all.
    then: End their lists early. Then some may stay without a place, but it is always the same ones in each settled plan.
  - change: All people are in one group, such as pairs for shared rooms.
    then: Then there may be no settled plan. This needs a different algorithm by Irving.
practice:
  name: Ladies' Choice
  url: https://onlinejudge.org/external/11/1175.pdf
bug:
  hints:
    - In both samples, each list of a workshop looks the same if you read it as wishes or as places.
    - A workshop writes 2 3 1. Which place does apprentice 1 have on this list?
  broken: 'table[place] = apprentice'
  fixed: 'table[apprentice] = place'
  why: The broken line only copies the list of the workshop. But you need the place of each apprentice, and that is the list turned around.
---
A town has `n` apprentices and `n` workshops. Each workshop has a place for one apprentice. Each apprentice has a list of all workshops, from the best wish to the last one. Each workshop has such a list of all apprentices.

A plan gives each apprentice a workshop. It is settled if there is no apprentice and no workshop that like each other more than what the plan gives them. Otherwise, these two would simply leave the plan and work together.

There is always a settled plan. If there are several, one of them is the best for all apprentices at the same time. Find this one.

## Input

The first line has `n`. Each of the next `n` lines has the list of one apprentice, with `n` numbers of workshops. After that, each of the next `n` lines has the list of one workshop, with `n` numbers of apprentices.

## Output

Print `n` numbers on one line. They are the workshops of apprentices `1`, `2` and so on.

## Limits

- `1 ≤ n ≤ 500`
- each list has each number from `1` to `n` exactly once
