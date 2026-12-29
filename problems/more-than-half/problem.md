---
title: More than half
level: easy
topic: greedy
added: 2026-12-29T09:19:00+06:00
summary: A club votes for its new name. Find out whether one name got more than half of all votes.
time: 1
memory: 256
samples: 2
notes:
  - Name 4 got four of the seven votes.
  - With a single vote, this name has all of them.
hints:
  - Take two votes for different names, and throw both away. Can a name with more than half of the votes lose its lead by this?
  - It loses at most one vote, while two votes disappear. So it still has more than half of the rest. What is left when you do this as long as possible?
  - Only votes for one name are left. Keep this name and a counter while you read the votes. But the last name on the table may still have won by chance, so count its votes at the end.
quiz:
  options: [stacks, two-pointers, binary-search]
  tell: >-
    Only one name can have more than half. Pairs of different votes cancel each other out, and this simple step never hurts the winner.
thinking:
  limits: >-
    300,000 votes are few enough for sorting or for a map. But there is a way with only two variables, which also works if the votes come from a file that does not fit into memory.
  slow: >-
    Count the votes for each name that appears, with one pass over the list for each. With many different names, that is far too slow.
  pattern: >-
    The word "more than half" is the key. All other names together have fewer votes than the winner. So even if every other vote takes away one vote for the winner, some of them are left at the end.
  build: >-
    Keep a leader and a lead, which starts at zero. For each vote, make this name the leader if the lead is zero. Then add one if the vote is for the leader, and subtract one if not. After that, go through the votes again and count those for the leader. Print the name only if it has more than half.
  corners: >-
    The first pass always ends with some name, even if nobody has more than half. That is why the second pass is needed. Exactly half is not enough. With one vote, this name wins.
complexity:
  time: O(n)
  space: O(1)
  why: Two passes over the votes, with two numbers in memory.
method:
  name: Cancel pairs of different items
  spot:
    - You look for an item that appears more than half of the time
    - You want to use almost no memory
    - You may read the items twice
  steps:
    - Keep one candidate and a counter.
    - If the counter is zero, take the new item as the candidate.
    - Count up for an equal item, and down for a different one.
    - Check the candidate with a second pass.
  why: >-
    Each step down removes a pair, one vote for the leader and one for another name. At the end, all votes are in such pairs, except the votes for the last leader. In each pair, the winner has at most one vote. So if some other name had won, it would have at most half of the votes in the pairs and none of the rest. That is not more than half of all, so only the last leader can be the winner.
ways:
  - name: Count for each name
    time: O(n²)
    note: One pass for each different name.
  - name: Sort, and look at the middle
    time: O(n log n)
    note: A name with more than half of the votes must be in the middle of the sorted list.
  - name: Count with a map
    time: O(n)
    note: Easy and fast, but it needs memory for each different name.
  - name: Cancel pairs
    time: O(n)
    note: Two variables. This is the voting method of Boyer and Moore.
tips:
  - Always ask whether the task promises a winner. If not, never leave out the second pass.
  - Looking at the binary digits also works. Each digit of the winner is the digit that more than half of the votes have.
  - Things that cancel each other in pairs often need only one counter.
twists:
  - change: Find all names with more than a third of the votes
    then: There can be two of them. Keep two candidates with two counters, and let three different votes cancel each other.
  - change: The question is asked for many parts of the list
    then: Store candidate and counter in a segment tree. Two parts are combined like two groups of votes.
  - change: The name with the most votes wins, even with less than half
    then: Pairs do not help any more. Count with a map.
practice:
  name: Majority Element
  url: https://leetcode.com/problems/majority-element/
bug:
  hints:
    - In both samples, there is a winner.
    - Which name is left at the end if the votes are 1, 2 and 3?
  broken: 'return leader'
  fixed: 'return 2 * votes > n ? leader : 0'
  why: After the first pass, some name is always left, even if it has very few votes. Only the count shows whether it really has more than half.
---
A club looks for a new name. The ideas are numbered, and each of the `n` members votes for one of them. The club takes a name only if it gets more than half of all votes.

Find this name, or say that there is none.

## Input

The first line has `n`. The second line has the number of the name for each vote.

## Output

Print the number of the name with more than half of the votes. If there is none, print `0`.

## Limits

- `1 ≤ n ≤ 300,000`
- Every name has a number between `1` and `1,000,000,000`
