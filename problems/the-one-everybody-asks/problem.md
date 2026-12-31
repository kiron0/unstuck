---
title: The one everybody asks
level: easy
topic: graphs
added: 2026-12-31T22:20:00+06:00
summary: Everybody else asks this person for advice, but this person asks nobody. Is there one in the village?
time: 2
memory: 256
samples: 2
notes:
  - Person 3 is asked by 1, 2 and 4, and asks nobody.
  - Nobody is asked by both of the others.
hints:
  - What two things must be true for this person? Can you see both of them from simple counts?
  - Can there be two such people in the same village?
  - Count for each person how many people ask them, and how many people they ask. You are looking for the counts n - 1 and 0. One walk through the list of pairs fills both tables.
quiz:
  options: [hashing, union-find, trees]
  tell: >-
    The pairs are arrows from person to person. For this question, you do not have to follow any arrow. The numbers of arrows in and out are enough.
thinking:
  limits: >-
    There are up to 200,000 people and 300,000 pairs. Checking each person against all pairs takes 60,000,000,000 steps. Counting takes one step for each pair.
  slow: >-
    For each person, go through all pairs. Count who asks this person, and check that this person asks nobody.
  pattern: >-
    The rule speaks about all others at once, and this is the same as a number. All pairs are different, so being asked n - 1 times means being asked by everybody else.
  build: >-
    Make two tables of zeros. For each pair, add 1 to the number of questions of the first person, and add 1 to the number of times that the second person is asked. Then go through all people and look for one who is asked n - 1 times and asks 0 times.
  corners: >-
    A village with one person has no pairs. This person asks nobody, and all others, namely none, ask this person. So the answer is 1. Being asked by everybody is not enough, because this person may ask somebody too.
complexity:
  time: O(n + m)
  space: O(n)
  why: Each pair changes two counts, and at the end each person is checked once.
method:
  name: Count arrows in and arrows out
  spot:
    - Pairs with a direction between people or things
    - One of them is special for all others
    - No longer chains matter
  steps:
    - Count the arrows that come in.
    - Count the arrows that go out.
    - Compare with the numbers that you need.
  why: >-
    A person is asked by at most n - 1 others, since nobody asks themselves and no pair is in the list twice. So the count n - 1 is reached exactly if every other person asks this one. The count 0 of own questions is the second condition word for word. So the check finds exactly the right people. There cannot be two of them. If there were, the first one would be asked by the second one, but the second one asks nobody. That is why you may stop at the first hit.
ways:
  - name: Check each person against the list
    time: O(n × m)
    note: No table needed. Good for testing.
  - name: One count for both
    time: O(n + m)
    note: Add 1 for being asked and subtract 1 for asking. Only the right person can reach n - 1.
  - name: Compare in pairs
    time: O(n)
    note: If you can look up in one step if a asks b, each look rules out one of the two people. After n - 1 looks, only one is left, and this one has to be checked.
  - name: Two counts
    time: O(n + m)
    note: The rule is easy to read in the code.
tips:
  - Before you walk through a network, ask if counting the arrows at each place is enough.
  - Words like "everybody" and "nobody" often turn into a count that is as large as possible or 0.
  - Check that there are no double pairs. With double pairs, a count can lie.
twists:
  - change: The pairs can be in the list more than once.
    then: Remove copies first, for example with a set of pairs or by sorting.
  - change: It is enough if advice reaches the person through others.
    then: Now chains matter. Look for a group of people who ask each other in a circle and from which no arrow goes out. If there is exactly one such group, everybody reaches it.
  - change: You may ask a computer only "does a ask b?", and each question is expensive.
    then: Use the comparison in pairs. Each answer rules out one person, so about 3n questions are enough.
practice:
  name: Find the Town Judge
  url: https://leetcode.com/problems/find-the-town-judge/
bug:
  hints:
    - In the samples, whoever is asked by all others asks nobody.
    - There are two people, and they ask each other. Who is the one that you are looking for?
  broken: 'if (asked[person] === n - 1) return String(person)'
  fixed: 'if (asked[person] === n - 1 && asks[person] === 0) return String(person)'
  why: The broken line checks only the first half of the rule. A person who is asked by everybody, but also asks somebody, does not count.
---
In a village live `n` people. When they need advice, they ask each other. You have a list of who asks whom.

People say that there is somebody very wise in the village. All other people ask this person for advice, but this person never asks anybody.

Find the number of this person, if the story is true.

## Input

The first line has `n` and `m`. Each of the next `m` lines has two numbers `a` and `b`, which means that person `a` asks person `b`. All these pairs are different.

## Output

Print the number of the wise person, or `-1` if there is no such person.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ m ≤ 300,000`
- `1 ≤ a, b ≤ n`, and `a` and `b` are different
