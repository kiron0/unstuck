---
title: The tightest group
level: hard
topic: network-flow
added: 2027-01-01T12:24:00+06:00
summary: Find the group of people with the most friendships per person, and print this number as a fraction.
time: 3
memory: 256
samples: 2
notes:
  - All four people together have 5 friendships, so this is 5 / 4. Three people have at most 3, and 3 / 3 is smaller.
  - The best group is everybody, with 3 friendships for 3 people. In its shortest form, 3 / 3 is 1 / 1.
hints:
  - The best fraction is hard to find directly. But suppose somebody claims that p / q is the best one. How could you check this?
  - Give each friendship inside the group q points, and let each person cost p points. The claim is wrong exactly if some group ends above 0. Which method chooses things that need other things?
  - Choosing friendships that need people is a question for the cheapest cut. If a better group exists, the cut also shows it. Use its fraction as the next claim, and repeat until nothing better is found.
quiz:
  options: [greedy, binary-search, union-find]
  tell: >-
    Each friendship brings something, but it needs two people who cost something. Such a choice is solved by a cheapest cut.
thinking:
  limits: >-
    With 100 people, there are 2^100 groups, so trying them all is impossible. But one flow in a network with about 1,100 points is fast. And only a few rounds are needed.
  slow: >-
    Go through all groups, count the friendships inside each one, and keep the best fraction.
  pattern: >-
    A fraction e / v is larger than p / q exactly if q × e - p × v is above 0. So the question about a fraction becomes a question about a sum. And in a sum, each friendship and each person has its own fixed value.
  build: >-
    Begin with the fraction of the whole group. Build a network from the source to every friendship with the size q, from each friendship to both of its people without a limit, and from each person to the sink with the size p. The best sum is q × m minus the largest flow. If it is 0, the fraction is the best one. Otherwise, take all people who can still be reached from the source after the flow. Count them and the friendships among them, and begin again with this fraction.
  corners: >-
    Without any friendship, the answer is 0 / 1. Divide both numbers by their greatest common divisor at the end. A person with no friends never helps. The best group does not need to be connected, but there is always a connected one that is just as good.
complexity:
  time: O(r × flow)
  space: O(n + m)
  why: Here, r is the number of rounds. The fraction grows in each round, and the group gets smaller each time. So there are at most n rounds, and usually fewer than 10.
method:
  name: Claim a ratio, and let a cut improve it
  spot:
    - The best ratio of a choice is asked
    - Gains need several things that have a cost
    - Trying all choices is impossible
  steps:
    - Start with the ratio of any choice.
    - Turn the ratio into a sum of gains and costs.
    - Find the best sum with a cheapest cut.
    - If it is above 0, take the new choice, and repeat.
  why: >-
    Look at a cut in this network. The links without a limit are never cut. So if a friendship stays on the side of the source, both of its people stay there as well. The cut then pays q for each friendship that is given up, and p for each person who stays. So its price is q × m - (q × e - p × v), where e and v count the friendships and people on the side of the source. The cheapest cut gives the largest value of q × e - p × v. If it is 0, no group has a fraction above p / q, so this is the best one. If it is larger, the group on this side has a larger fraction. So every round improves the result. There are only finitely many fractions, so the process ends, and it ends only at the best one.
ways:
  - name: All groups
    time: O(2^n × m)
    note: Good for testing with up to about 14 people.
  - name: Guess the fraction by halving
    time: O(log n × flow)
    note: Two different fractions are never closer than 1 / n². So stop when the range is smaller than this, and take the group of the last success.
  - name: Jump from group to group
    time: O(r × flow)
    note: Uses only whole numbers, and needs only a few rounds.
  - name: Remove the loneliest person
    time: O(m log n)
    note: Again and again, remove somebody with the fewest friends, and remember the best fraction on the way. This is only close to the best, but never less than half of it. For huge networks, this is often enough.
tips:
  - With ratios, work with the two whole numbers and not with a decimal number. Then the check for 0 is exact.
  - To find the chosen things after a flow, walk from the source along all links that still have room.
  - The same picture works for projects that need tools, or for orders that need machines.
twists:
  - change: Each friendship has a strength, and the sum of the strengths per person counts.
    then: Use q × strength as the size of the link to this friendship. The rest stays the same.
  - change: A certain person must be in the group.
    then: Let this person cost nothing in the network, and subtract p from the result by hand.
  - change: The number of triangles of friends per person is asked.
    then: Use triangles in place of friendships, and link each of them to three people.
practice:
  name: Hard Life
  url: https://onlinejudge.org/external/13/1389.pdf
bug:
  hints:
    - In the samples, the whole group is already the best one.
    - Four people are all friends with each other, and a fifth one is a friend of only one of them. Which friendships belong to the group of four?
  broken: 'if (inside(a) || inside(b)) gain++'
  fixed: 'if (inside(a) && inside(b)) gain++'
  why: A friendship counts for the group only if both people belong to it. The broken line also counts friendships that lead out of the group.
---
At a school, there are `n` people and `m` pairs of friends. You want to find a group in which people are as close to each other as possible.

For a group, count the pairs of friends with both people in the group. Divide this number by the number of people in the group. The result says how tight the group is. The group needs at least one person.

How tight is the tightest group? Print it as a fraction in its shortest form.

## Input

The first line has `n` and `m`. Each of the next `m` lines has two numbers `a` and `b`, two people who are friends.

## Output

Print two numbers, the upper and the lower part of the fraction, in its shortest form. If nobody has a friend, print `0 1`.

## Limits

- `1 ≤ n ≤ 100`
- `0 ≤ m ≤ 1,000`
- nobody is their own friend, and no pair appears twice
