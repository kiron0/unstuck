---
title: The best word by swaps
level: medium
topic: union-find
added: 2027-01-01T13:23:00+06:00
summary: Certain pairs of places may swap their letters as often as you like. Find the word that comes first in a dictionary.
time: 2
memory: 256
samples: 2
notes:
  - The places 1, 2 and 3 can exchange all their letters through place 3. In order, e, n and t give "ent". The last letter cannot move.
  - No swap is allowed, so the word stays.
hints:
  - Suppose you may swap places 1 and 2, and also 2 and 3. Which orders of these three letters can you get?
  - You can get all of them. So places that are joined by swaps, directly or through others, form a group. What is the best you can do inside a group?
  - Sort the letters of the group, and give the smallest one to the first place of the group, and so on. Use union-find to get the groups.
quiz:
  options: [greedy, graphs, strings]
  tell: >-
    Pairs of things are connected, and only the question "are they in the same group" matters, not the way between them.
thinking:
  limits: >-
    The word has up to 200,000 letters, and there are up to 200,000 pairs. Trying swaps one after another has no clear end. But finding the groups is almost one walk, and sorting letters is fast too.
  slow: >-
    Make every swap that leads to a smaller word, until no such swap is left. This can even get stuck before the best word is found.
  pattern: >-
    With enough swaps, the letters inside a group can be put into any order. And groups do not influence each other. So each group can be handled on its own, and inside it, the sorted order is the best.
  build: >-
    Join both places of each pair with union-find. Collect the letters of each group, and sort them. Then walk through the places from left to right. At each place, take the next smallest letter of its group.
  corners: >-
    Without any pairs, nothing changes. The same pair can appear twice, and a pair can join a place with itself. To find the group of a place, you have to follow the links up to the top, because the direct link may be out of date.
complexity:
  time: O(n log n + m)
  space: O(n)
  why: The groups need almost no time. Sorting all letters takes the most. With counting for the 26 letters, even this becomes one walk.
method:
  name: Join places, then sort inside each group
  spot:
    - Pairs may be swapped as often as you like
    - The best order is asked
    - Connections through others count as well
  steps:
    - Join the places of each pair.
    - Collect what lies in each group.
    - Sort it.
    - Give it back from left to right.
  why: >-
    A letter can never leave its group, because each swap stays inside one. Within a group, any two letters can be exchanged, even if their places are not a pair. For this, move one letter along the pairs until it meets the other one, and then move the other one back along the same way. All letters in between end at their old places. So every order inside a group is possible. Now look at the best word. Its first letter should be as small as possible, and the smallest letter of this group is the best choice. The same holds for the next place with the letters that are left, and so on. This is exactly the sorted order in each group.
ways:
  - name: Try all words
    time: huge
    note: Search in waves from the first word, one swap at a time. Good for testing with short words.
  - name: Walk through the groups
    time: O(n log n + m)
    note: Build a network of the pairs, and find each group with a walk. It needs lists of neighbours.
  - name: Union-find
    time: O(n log n + m)
    note: No lists of neighbours, and pairs can be read one after another.
tips:
  - If swaps may be repeated without a limit, do not think about single swaps. Think about which orders can be reached.
  - Always ask for the top of a group with the find function. Never read the link directly.
  - Sort all places once by their letters, and hand them out to the groups. Then you do not need to sort each group.
twists:
  - change: The word that comes last in a dictionary is asked.
    then: Sort each group from large to small.
  - change: Each pair has a price for every swap, and the total should be as low as possible.
    then: This is much harder. Only small cases can be solved, with a shortest way through all words.
  - change: New pairs arrive one after another, and after each of them, the word is asked.
    then: When two groups are joined, pour the smaller one into the larger one, and keep the letters sorted.
practice:
  name: Smallest String With Swaps
  url: https://leetcode.com/problems/smallest-string-with-swaps/
bug:
  hints:
    - In the samples, each place links directly to the top of its group.
    - The pairs are 1 2 and then 2 3. What is the direct link of place 1 after that?
  broken: 'const group = parent[i]'
  fixed: 'const group = find(i)'
  why: When two groups are joined, only the top gets a new link. Other places still point to the old top, so they seem to be in another group.
---
On a wall, there is a word with `n` letters in a row. The places have the numbers `1` to `n`. There are `m` pairs of places that are joined by a small lever. If you pull a lever, the letters at its two places are swapped.

You can pull all levers as often as you like and in any order.

Which words can you make? Find the one that would come first in a dictionary.

## Input

The first line has `n` and `m`. The second line has the word. Each of the next `m` lines has two numbers `a` and `b`, the places that a lever joins.

## Output

Print the word that comes first in a dictionary.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ m ≤ 200,000`
- all letters are from `a` to `z`
