---
title: Cousins in the archive
level: hard
topic: trees
added: 2027-01-01T14:22:00+06:00
summary: For many questions, count the people who share the same ancestor exactly p steps above a person.
time: 3
memory: 256
samples: 2
notes:
  - Two steps above person 4 is person 2. Two steps below person 2 are the people 4, 5 and 6, so there are 2 others. One step above 4 is person 3, who has the children 4 and 5.
  - Nobody is known above person 2.
hints:
  - The ancestor p steps above is one person. Once you have this person, whom do you have to count?
  - Count everybody below this ancestor who is at the same level as the person in the question. Walk through the family tree in depth, and number everyone when you arrive. What do the numbers below one person look like?
  - They form one range without gaps. So keep a sorted list of these numbers for each level. Two searches by halving count those in the range. The ancestor itself can be found in the list of its own level, too.
quiz:
  options: [graphs, binary-search, union-find]
  tell: >-
    Everyone has at most one parent, and questions are about ancestors and all people below them. So give the people numbers in which each branch is a range.
thinking:
  limits: >-
    There are up to 200,000 people and 200,000 questions. A family tree can be a long chain, so climbing up p steps can take 200,000 steps for each question. That is 40,000,000,000 in total. Searches by halving need about 18 steps.
  slow: >-
    Climb up p steps from the person. Then walk through everything below this ancestor, and count the people who are p levels deeper.
  pattern: >-
    In a walk in depth, everybody below a person is visited before the walk goes back above them. So each branch is a connected part of the order. And the people of one level, listed in this order, are sorted by these numbers automatically.
  build: >-
    Number all people in the order of the walk, and save for each one where their branch ends. Put the number of each person into the list of their level. For a question, the ancestor is at the level of the person minus p. It is the last one in the list of that level whose number is not larger than the number of the person. Then count in the list of the person's own level how many numbers are inside the range of the ancestor. Subtract 1 for the person.
  corners: >-
    If the level of the person is smaller than p, there is no such ancestor, and the answer is 0. Several people can have no known parent, so there are several trees. A parent can have a larger number than the child in the input. The trees can be very deep, so use a stack of your own in place of function calls.
complexity:
  time: O((n + q) × log n)
  space: O(n + q)
  why: One walk numbers all people. Each question needs three searches by halving.
method:
  name: Branches as ranges, one sorted list for each level
  spot:
    - Questions about everyone at one level below a person
    - The tree does not change
    - The tree can be very deep
  steps:
    - Number the people in a walk in depth.
    - Save the range of each branch.
    - Keep a sorted list of numbers for each level.
    - Count inside a range by halving.
  why: >-
    The walk gives a number to a person first, and then to everybody in the branch before anyone else. So the branch of a person is exactly the range from their own number to the last number in the branch. Now take a person v and the level of the ancestor we look for. The branches of all people at this level are ranges that do not overlap, and the ancestor is the one whose range holds v. This range must begin at or before the number of v, and no other range can begin in between. So it is the last one at this level with a number that is not larger. The people with the same ancestor p steps above are those in this range who are p levels deeper, and this is the level of v. Each list is sorted, because people are added in the order of the walk. So two searches count them.
ways:
  - name: Climb and walk
    time: O(q × n)
    note: Good for testing.
  - name: Jumps of doubled length
    time: O((n + q) × log n)
    note: Save for each person the ancestors 1, 2, 4, 8 and so on steps above. This finds the ancestor too, but needs much more memory.
  - name: Collect the questions first
    time: O((n + q) × log n)
    note: Note the questions at their ancestors. During a second walk, count the people of each level. The answer is the count after the branch minus the count before it.
  - name: Lists for each level
    time: O((n + q) × log n)
    note: The ancestor and the count come from the same lists.
tips:
  - If a question is about everything below a point in a tree, turn branches into ranges first.
  - Look twice at a sorted list that you already have. Here, it also finds the ancestor.
  - Test with a chain of 200,000 people. Functions that call themselves often break there.
twists:
  - change: Count all people below the ancestor, not only those at the same level.
    then: The range itself gives the answer. Subtract its beginning from its end.
  - change: New children are added between the questions.
    then: Read all events first, and build the final tree. Then a Fenwick tree for each level can switch people on at the right time.
  - change: Each person has an eye colour, and the number of different colours among the cousins is asked.
    then: Counting is not enough now. Pour the smaller sets into larger ones on the way up, with one set for each level.
practice:
  name: Blood Cousins
  url: https://codeforces.com/problemset/problem/208/E
bug:
  hints:
    - In the samples, the common ancestor always has a known parent, or there is no ancestor at all.
    - Person 1 has two children, 2 and 3, and nothing is known above 1. Do 2 and 3 share a parent?
  broken: 'if (level[person] <= up) return 0'
  fixed: 'if (level[person] < up) return 0'
  why: People without a known parent are at level 0. From level 1, one step up leads exactly to them, and this is allowed.
---
An archive holds the family records of `n` people. For each person, at most one parent is written down. If nothing is known, there is a `0`.

The parent of a person is one step above. The parent of the parent is two steps above, and so on.

You get `q` questions. Each one has a person `v` and a number `p`. Find the ancestor exactly `p` steps above `v`. How many other people also have this same ancestor exactly `p` steps above them?

If there is no known ancestor `p` steps above `v`, the answer is `0`.

## Input

The first line has `n` and `q`. The second line has `n` numbers, the parents of the people `1` to `n`, or `0`. Each of the next `q` lines has two numbers `v` and `p`.

## Output

Print the answers to all questions in one line.

## Limits

- `1 ≤ n, q ≤ 200,000`
- `1 ≤ v, p ≤ n`
- nobody is their own ancestor
