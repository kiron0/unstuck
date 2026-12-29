---
title: Family songs
level: hard
topic: trees
added: 2026-12-29T12:17:00+06:00
summary: Everyone in a large family has a favourite song. How many different songs does each branch of the family know?
time: 3
memory: 256
samples: 2
notes:
  - Persons 2 and 4 like the same song 7. All four persons together like the songs 5, 7 and 9.
  - Everybody likes the same song, so each branch knows one song.
hints:
  - The numbers of two children cannot simply be added. Why? What do you need to know about each child instead?
  - Give each person a set of songs, and put the sets of the children into the set of the parent. This can be slow for a long chain. Which of two sets should you pour into the other one?
  - Always pour the smaller set into the larger one, no matter whose it is. If all songs are different, each song that moves lands in a set that is at least twice as large as before. How often can this happen to one song?
quiz:
  options: [bitmask-dp, two-pointers, matching]
  tell: >-
    Each person is the top of a branch, and the answer for a branch is made from the branches of the children.
thinking:
  limits: >-
    With 200,000 persons, a chain of parents and children can be 200,000 long. If each step of this chain copies a whole set, that makes 20 billion steps.
  slow: >-
    For each person, collect the songs of all people below again. In a long chain, this looks at the same persons again and again.
  pattern: >-
    You need all members of a set, not only its size, because the children can share songs. So sets must be joined. Joining is cheap if you only move the members of the smaller set.
  build: >-
    Start with a set for each person that holds only the own song. Go through the persons from the last to the first. When you reach a person, all people below are already in the set, so write down its size. Then join this set with the set of the parent. Compare the sizes, move the songs of the smaller set into the larger one, and give the larger one to the parent.
  corners: >-
    The set of a child can be larger than the set of the parent. Then the parent takes over this set, but the songs of the parent must still be moved into it. Write down the size before the set is given away, because it changes later.
complexity:
  time: O(n log n)
  space: O(n)
  why: If all songs are different, each one moves at most 17 times, because its set doubles each time. Equal songs only make the sets smaller.
method:
  name: Pour the smaller set into the larger one
  spot:
    - Each node of a tree needs a set or a map of everything below it
    - Groups are joined, and never split again
    - A single number for each group is not enough
  steps:
    - Give each node its own small set.
    - Go from the leaves to the root.
    - Join the sets of a node and its parent, and only move the smaller one.
    - Read the answer of a node before its set is given away.
  why: >-
    First suppose that all songs are different. A song only moves when its set is the smaller one, so afterwards it is in a set at least twice as large. With n persons, this can happen at most log n times to each song. Now let some songs be equal. If a moved song is already in the larger set, one of the two disappears for good. That happens fewer than n times in total, and it leaves less to move later. So all moves together stay near n log n.
ways:
  - name: Collect the songs again for each person
    time: O(n²)
    note: Fast for flat families, but far too slow for a long chain.
  - name: Pour the smaller set into the larger one
    time: O(n log n)
    note: Short, and also works for counts, sums and largest values.
  - name: Put the tree into a row, and count with a Fenwick tree
    time: O(n log n)
    note: Each branch becomes a range. For each range, count only the last place of each song.
tips:
  - Swap the two sets, and not their contents. In most languages, this only changes two references.
  - Do not copy a set when you give it to the parent. The copy alone would make the program slow again.
  - Test a chain with different songs. There, the child always has the larger set.
twists:
  - change: Which song is the most common one in each branch?
    then: Use maps with counts, and keep the largest count while you move the smaller map.
  - change: The favourite songs can change between questions.
    then: Put the tree into a row, so that each branch is a range, and use a method for ranges with changes.
  - change: How many songs are known only inside this branch?
    then: Use maps with counts, and compare each count with the total for this song.
practice:
  name: Distinct Colors
  url: https://cses.fi/problemset/task/1139
bug:
  hints:
    - In the samples, no child brings a larger set that lacks the song of the parent.
    - The set of the child is larger. Where do the songs of the parent go?
  broken: 'if (small.size > large.size) large = small'
  fixed: 'if (small.size > large.size) [large, small] = [small, large]'
  why: The broken line takes the larger set of the child, but forgets the set of the parent. The songs that were in it are lost.
---
A family has `n` persons, numbered in the order in which they were born. Person `1` is the oldest one. For each other person, you know one parent, who is also in this list and was born earlier.

Each person has one favourite song. The branch of a person is this person together with all children, their children, and so on.

How many different favourite songs are there in the branch of each person?

## Input

The first line has `n`. The second line has the favourite songs of the `n` persons. The third line has `n - 1` numbers, the parents of person `2`, person `3` and so on.

## Output

Print `n` numbers on one line, one for the branch of each person.

## Limits

- `2 ≤ n ≤ 200,000`
- each song is a number from `1` to `1,000,000,000`
