---
title: Notes about the keys
level: easy
topic: union-find
added: 2027-01-01T07:21:00+06:00
summary: Some notes say that two keys are the same, others that they differ. Count the notes that cannot be true.
time: 3
memory: 256
samples: 2
notes:
  - Key 1 is like key 2, and key 3 is like key 2. So keys 1 and 3 are the same too, and the fourth note is wrong. The third one is fine.
  - No two keys are known to be the same.
hints:
  - If key 1 is like key 2 and key 2 is like key 3, what do you know about keys 1 and 3?
  - The notes of the first kind put the keys into groups. A note of the second kind is wrong exactly if both keys are in one group. Is it a problem that a note of the first kind can come later in the list?
  - Read the list twice. In the first round, join the groups for all notes of the first kind. In the second round, compare the groups for each note of the second kind.
quiz:
  options: [hashing, graphs, two-pointers]
  tell: >-
    "Is the same as" goes on from one item to the next. Groups are only joined and never split, and then you ask if two items are in one group.
thinking:
  limits: >-
    There are up to 200,000 keys and 200,000 notes. If you gave a new group name to all keys of a group at each join, this could take 40,000,000,000 steps.
  slow: >-
    Give each key a group number. For each note of the first kind, go through all keys, and change one of the two numbers into the other one.
  pattern: >-
    Only two actions are needed, join two groups and find the group of a key. Each group can be a tree of keys with one boss at the top. Then a join changes only one pointer.
  build: >-
    At first, each key is its own boss. To find the boss of a key, follow the pointers to the top, and shorten the way while you walk. For a note of the first kind, let the boss of one key point to the boss of the other one. After all joins, count the notes of the second kind whose keys have the same boss.
  corners: >-
    A note of the second kind can stand before the joins that make it wrong. So do not count in the first round. Two keys can be joined twice, and this changes nothing. There can be no wrong note at all.
complexity:
  time: O((n + m) × log n)
  space: O(n)
  why: Following and shortening the pointers takes only a few steps on average.
method:
  name: First join, then ask
  spot:
    - Facts of the kind "these two are equal"
    - Equality goes on through other items
    - Other facts have to be checked against them
  steps:
    - Separate the two kinds of facts.
    - Join all groups for the equal ones.
    - Compare the top items for the others.
    - Count what does not fit.
  why: >-
    After the first round, two keys have the same boss exactly if there is a chain of notes that leads from one to the other. If there is such a chain, the keys must be the same, so a note that says the opposite is wrong. If there is no such chain, you can cut all keys of one group in the same shape and give each group its own shape. Then all notes of the first kind are true, and the note of the second kind is true as well. So it can be true. This is why the count is exact. The order of the notes does not matter, because the first round has seen all joins before the first comparison.
ways:
  - name: New numbers for a whole group
    time: O(n × m)
    note: Good for testing.
  - name: Walk through the groups
    time: O(n + m)
    note: Draw a line for each note of the first kind, and find the connected parts with a search. Each key gets the number of its part.
  - name: Union-find
    time: O((n + m) × log n)
    note: Short, and it also works if new notes come in later.
tips:
  - Compare the top items, and never the direct pointers. Two keys of one group can have different direct pointers.
  - If facts can come in any order, sort them by kind first. Here, two rounds do this.
  - Shorten the way in each search. Without it, a chain of pointers can get very long.
twists:
  - change: The notes come one after another, and you want to know the first one that does not fit the earlier ones.
    then: Now a later join can also be the problem. Keep for each group a list of the groups that must differ, and join the smaller list into the larger one.
  - change: There are only two shapes of keys.
    then: Then "different" goes on as well, because different from different is the same. Use two places for each key, one for each shape.
  - change: The notes tell how much one thing is longer than another one.
    then: Store the difference to the boss with each pointer, and add up the differences on the way.
practice:
  name: Satisfiability of Equality Equations
  url: https://leetcode.com/problems/satisfiability-of-equality-equations/
bug:
  hints:
    - In the samples, each key points directly to the boss of its group.
    - Play the notes "1 is like 2" and "2 is like 3". Where do keys 1 and 3 point to after that?
  broken: 'if (kind === 2 && boss[a] === boss[b]) wrong++'
  fixed: 'if (kind === 2 && find(a) === find(b)) wrong++'
  why: The direct pointer of a key may lead to another key that is not the top one. Only the way up to the top shows the group.
---
A drawer is full of old keys with the numbers `1` to `n`. Some of them have exactly the same shape and open the same lock.

Over the years, people have put `m` notes into the drawer. There are two kinds of them:

- keys `a` and `b` are the same
- keys `a` and `b` are different

You know that all notes of the first kind are true. But some notes of the second kind are wrong, because they do not fit together with the notes of the first kind.

How many notes of the second kind are surely wrong?

## Input

The first line has `n` and `m`. Each of the next `m` lines has three numbers: the kind of the note, `1` for the same and `2` for different, and the two different keys `a` and `b`.

## Output

Print the number of notes of the second kind that cannot be true.

## Limits

- `2 ≤ n ≤ 200,000`
- `1 ≤ m ≤ 200,000`
