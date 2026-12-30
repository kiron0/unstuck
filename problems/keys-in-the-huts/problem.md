---
title: Keys in the huts
level: easy
topic: graphs
added: 2026-12-30T21:30:00+06:00
summary: Every hut is locked, and its key lies in some other hut. Only the first one is open. How many huts can you get into?
time: 1
memory: 256
samples: 2
notes:
  - Hut 1 has the keys for the huts 3 and 4. Hut 4 is empty, and hut 3 only has a key for hut 1. The key for hut 5 lies in hut 2, which stays locked.
  - The key in hut 1 opens hut 2, so both huts are open.
hints:
  - Start with the keys in hut 1. What can you do with each hut that you open with them?
  - Each hut that you open can give you new keys. So keep a list of open huts that you still have to search, and add new ones at the end.
  - The same key can lie in many huts. Mark a hut as soon as you have its key, so that you never search it twice.
quiz:
  options: [backtracking, prefix-sums, binary-search]
  tell: >-
    Huts lead to other huts over keys, and you want to know everything that can be reached from one start. This is a search through a network.
thinking:
  limits: >-
    There are up to 100,000 huts and 200,000 keys. If you look through all huts again after each new key, it can take 10,000,000,000 steps. Each hut should be searched once.
  slow: >-
    Go through all huts again and again. When a hut is open, use its keys. Stop when a whole round brings nothing new. In a bad order, each round opens only one hut.
  pattern: >-
    A hut that you have searched never gives anything new. So all that matters is the list of huts that are open but not searched yet.
  build: >-
    Put hut 1 on a list and mark it as open. Take the huts from the list one after another. For each key in a hut, check whether its hut is marked. If not, mark it and put it at the end of the list. When the end of the list is reached, its length is the answer. Then look for the first hut without a mark.
  corners: >-
    A hut can hold its own key or the key of hut 1. The same key can lie in a hut twice. Hut 1 can be empty, and then only this one is open. If all huts are open, the second number is 0.
complexity:
  time: O(n + k)
  space: O(n + k)
  why: Each of the n huts is searched at most once, and each of the k keys is looked at once.
method:
  name: Everything that can be reached
  spot:
    - Things lead to other things
    - There is one starting point
    - Only what you can reach matters, not how far it is
  steps:
    - Mark the start and put it on a list.
    - Take the next item from the list.
    - Mark and add everything new that it leads to.
    - Stop at the end of the list.
  why: >-
    Only huts with a key from an open hut come onto the list, so every marked hut can really be opened. The other way round, suppose that some hut can be opened but has no mark. Follow the row of huts that leads to it from hut 1. Hut 1 has a mark, so somewhere in this row, a marked hut holds the key of a hut without a mark. But the marked hut was searched, and all its keys were used. This cannot be, so all huts that can be opened are marked.
ways:
  - name: Repeat rounds over all huts
    time: O(n × (n + k))
    note: Easy, but slow if the huts lie in a bad order.
  - name: A function that calls itself for each new hut
    time: O(n + k)
    note: Short, but a long row of huts can make the calls too deep.
  - name: A list that grows
    time: O(n + k)
    note: No deep calls, and the list itself is the answer.
tips:
  - Mark a hut when you put it on the list, not when you search it. Then it can never be on the list twice.
  - In JavaScript and Python, a loop over a list also visits items that are added during the loop. This makes the code very short.
  - The same few lines solve many tasks. Links between pages, friends of friends and rooms in a maze are all the same picture.
twists:
  - change: You want to know how many huts you must search before you have the key for hut n.
    then: Store for each hut the number of steps from hut 1. The list visits the huts in the order of their steps.
  - change: Some huts need two different keys.
    then: Count the keys that you have for each hut, and add it to the list when the count is complete.
  - change: You may break one lock. Which hut opens the most new ones?
    then: Huts that open each other in a ring belong together. Join these rings first, and then compare the starts.
practice:
  name: Keys and Rooms
  url: https://leetcode.com/problems/keys-and-rooms/
bug:
  hints:
    - In the samples, all useful keys lie in hut 1.
    - Hut 1 has the key for hut 2, and hut 2 has the key for hut 3. Is hut 2 ever searched?
  broken: 'for (const hut of [...open]) {'
  fixed: 'for (const hut of open) {'
  why: The broken line makes a copy of the list before the loop. New huts are added to the list, but the loop only goes through the copy. So only hut 1 is searched, and keys in other huts are never used.
---
In a forest, there are `n` huts with the numbers 1 to `n`. All of them are locked, except hut 1.

In each hut, there can be some keys. Each key opens one hut and has its number on it. When you are in a hut, you can take all keys with you. You can walk between the huts as often as you like, and a key can be used many times.

You begin without any keys. How many huts can you get into, and which is the first hut that stays locked?

## Input

The first line has `n`. The next `n` lines describe the huts 1 to `n`. Each one begins with the number of keys in this hut, and then the numbers of these keys follow.

## Output

Print two numbers, how many huts you can get into and the smallest number of a hut that stays locked. If you can get into all huts, print `0` as the second number.

## Limits

- `1 ≤ n ≤ 100,000`
- there are at most `200,000` keys in all huts together
