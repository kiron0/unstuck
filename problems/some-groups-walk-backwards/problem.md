---
title: Some groups walk backwards
level: medium
topic: linked-lists
added: 2027-01-02T08:18:00+06:00
summary: A line is split into groups of 1, 2, 3 and so on. Groups of even size turn round. Who is behind whom now?
time: 1
memory: 256
samples: 2
notes:
  - The line is 2, 5, 1, 3, 6, 4. The groups are 2, then 5 and 1, then 3, 6 and 4. Only the second group has an even size. The new line is 2, 1, 5, 3, 6, 4.
  - The groups are 1, then 2 and 3, and both persons of the second group change places.
hints:
  - What is the size of the last group? Is it always the size that it should have?
  - Before you turn a group round, you must know how many people are in it. So walk through it once and count. Which two places do you have to remember to join everything again?
  - To turn a group round, go through it and let each person look at the one who was before. What must the first person of the group look at, when this person is the last one afterwards?
quiz:
  options: [queues, stacks, two-pointers]
  tell: >-
    Each item only knows the next one. The order is changed by setting these links anew, without moving anything.
thinking:
  limits: >-
    There are up to 200,000 people. Each person should be visited only two or three times. The groups grow, so there are only about 630 of them.
  slow: >-
    Write the whole line into a list, cut it into groups, turn some of them round, and write down the links again.
  pattern: >-
    The line is a chain of links. Turning a stretch round changes only the links inside it and the two links at its ends.
  build: >-
    The first group is just the first person, and nothing happens. Remember the last person who is finished. For the next group, walk ahead and count the people, at most as many as the group should have. If the count is even, turn the group round. To do this, begin with the person behind the group, and let each person of the group look at the one before. Then link the finished part with the new first person. The old first person of the group is now the last one, and is the last person who is finished. If the count is odd, just move on to the end of the group.
  corners: >-
    The last group can be smaller than planned, and then its real size decides. If nobody is left after a group, stop. The first person of the line never changes.
complexity:
  time: O(n)
  space: O(1)
  why: Each person is counted once and turned round at most once, and only a few places are remembered.
method:
  name: Count first, then turn the stretch round
  spot:
    - A chain is split into groups
    - Some groups are turned round
    - The last group can be shorter
  steps:
    - Remember the end of the finished part.
    - Walk ahead and count the group.
    - Turn the links inside the group round.
    - Join both ends again.
  why: >-
    Before each group, the part up to the remembered person is final, and the rest is still in the old order. Counting changes nothing, so afterwards it is known if the group must turn. While turning, each person gets a link to the one who was visited before. The first one gets the link to the person behind the group, so the rest of the line is not lost. At the end, the last visited person is the new front of the group, and the remembered person gets a link to this one. Now the part up to the old first person of the group is final. So the same is true for the next group, until nobody is left.
ways:
  - name: Write the line into a list
    time: O(n)
    note: Cut, turn and join. Easy to write, but it needs a second list. Good for testing.
  - name: Use a pile for each group
    time: O(n)
    note: Put the people of a group on a pile and take them off again. This needs as much space as the largest group.
  - name: Change only the links
    time: O(n)
    note: No extra list at all.
tips:
  - In a chain, remember the item before a stretch and the item after it. Then the stretch can be joined again.
  - Count a group before you change it, if its real size matters.
  - After turning a stretch round, its old first item is its last one.
twists:
  - change: All groups have the same size k, and only full groups turn round.
    then: The same steps work with a fixed size. Stop when the last group is not full.
  - change: Groups with an odd size turn round.
    then: Change the check. The first group has only one person, so the first person still stays.
  - change: Each group turns round by moving its first person to its end.
    then: Then only three links change for each group, and you do not have to go through all of it again.
practice:
  name: Reverse Nodes in Even Length Groups
  url: https://leetcode.com/problems/reverse-nodes-in-even-length-groups/
bug:
  hints:
    - In the samples, the last group is as large as planned.
    - Try five people. The groups have 1, 2 and then only 2 people, although the last one should have 3. Does the last group turn round?
  broken: 'if (size % 2 === 1) {'
  fixed: 'if (count % 2 === 1) {'
  why: The rule is about the real number of people in a group. The broken line uses the planned size, and this is wrong for a last group that is too small.
---
`n` people with the numbers `1` to `n` walk in a line. Each person only knows who walks directly behind them.

From the front to the back, the line is split into groups. The first group has 1 person, the second one has 2 people, the third one has 3 people, and so on. If there are not enough people for the last group, it just has fewer.

Now each group with an even number of people turns round. So the last one of the group is its first one afterwards, and so on. Groups with an odd number of people do not change. All groups stay at their places in the line.

Who walks behind whom now?

## Input

The first line has `n` and the number of the first person in the line. The second line has `n` numbers. The number at place `i` is the person behind person `i`, or `0` if nobody is there.

## Output

Print `n` numbers in the same way. The number at place `i` is the person behind person `i` afterwards, or `0`.

## Limits

- `1 ≤ n ≤ 200,000`
- all `n` people are in the same line
