---
title: Keys in dictionary order
level: medium
topic: tries
added: 2026-12-31T14:22:00+06:00
summary: A hotel sorts its room keys like words, so 10 comes before 2. Which key hangs on hook k?
time: 2
memory: 256
samples: 2
notes:
  - In the first hotel, the keys hang in the order 1, 10, 11, 12, 13, 2, 3 and so on. The second one has only 9 rooms, so nothing changes. In the third one, the first 11 hooks have the keys that start with 1.
  - The order starts with 1, 10, 100, 11 and 12.
hints:
  - Try n = 25 on paper. How many keys start with a 1, and on which hooks are they?
  - They hang next to each other, right behind the 1 itself. So if hook k is not among them, you can jump over all of them at once. How do you count the keys that start with a given number?
  - For the beginning 12, these are 12, then 120 to 129, then 1200 to 1299, and so on, as long as they are at most n. If the group ends before your hook, go to the next number, 13. Otherwise go into the group, to 120.
quiz:
  options: [binary-search, number-theory, backtracking]
  tell: >-
    Numbers in dictionary order form a tree, where each step down adds one digit. Counting whole branches lets you jump over them.
thinking:
  limits: >-
    A hotel has up to 100,000,000,000,000 rooms, so you cannot make a list of the keys, and you cannot even walk from hook to hook. There are up to 2,000 hotels. Going down digit by digit takes at most 15 levels.
  slow: >-
    Write down all numbers from 1 to n, sort them as words, and take the one at place k. This works for up to about 100,000 rooms.
  pattern: >-
    Think of a tree of digits, as for words. Below each number, there are up to ten children, with one more digit. Dictionary order visits a number first and then its whole branch. The size of a branch is easy to compute, because on each level its numbers stand next to each other.
  build: >-
    Stand on the 1 and note how many hooks are still to go, which is k - 1. Count the keys in the branch of your number. If there are at most as many as the hooks still to go, skip the branch, subtract its size, and add 1 to your number. Otherwise step to the first child, which is ten times your number, and subtract one hook. Stop when no hooks are left.
  corners: >-
    On the last level, only a part of the numbers may exist, so cut the range at n, and count n itself. Adding 1 to a 19 gives 20, which is the same key as the next branch after 1, but you never get there, because the branch of 1 is skipped as a whole. The numbers fit exactly in a double, but not in 32 bits.
complexity:
  time: O(q × log² n)
  space: O(1)
  why: Logarithms are to the base 10 here. On each of the 15 levels, you skip at most 9 branches, and counting one branch takes up to 15 steps.
method:
  name: Skip whole branches of the digit tree
  spot:
    - You want the k-th item of a sorted order
    - The order goes by beginnings, digit by digit
    - The number of items with a given beginning is easy to count
  steps:
    - Start at the first item.
    - Count the items in its branch.
    - Skip the branch if the target is behind it.
    - Otherwise go one level down.
  why: >-
    At each moment, your number is the first key that was not passed yet, and you know exactly how many keys are still between you and the target. All keys that start with your number hang directly behind it. If their count is at most the number of hooks to go, the target is not among them, and the next key after the branch is your number plus 1. If the count is larger, the target is inside, and the next key is the first child, which exists because the branch has more than one key. So both steps keep the note true, and with 0 hooks to go you stand on the target.
ways:
  - name: Sort the numbers as words
    time: O(n log n)
    note: Two lines of code. Good for testing.
  - name: From key to key
    time: O(k)
    note: Go to ten times the number if it exists, otherwise add 1 and remove zeros at the end. This is fine for small k.
  - name: Skip branches
    time: O(log² n)
    note: Never looks at single keys, only at the sizes of groups.
tips:
  - To find the k-th item, you often do not need the items before it. It is enough to count groups of them.
  - Write ranges as "from" and "to", where "to" is the first number that is too large. Then the size is simply to - from.
  - Check your count with numbers just around a power of ten, such as n = 9, 10, 99 and 100.
twists:
  - change: You get a key, and you want to know its hook.
    then: Add up the sizes of all branches that you skip on the way to this key, plus one for each step down.
  - change: The keys are in reverse dictionary order.
    then: Look for hook n + 1 - k in the normal order.
  - change: The keys are words from a list and not all numbers up to n.
    then: Build a real tree of letters, and store in each node how many words are below it.
practice:
  name: K-th Smallest in Lexicographical Order
  url: https://leetcode.com/problems/k-th-smallest-in-lexicographical-order/
bug:
  hints:
    - In the samples, you never have to skip a group that is cut off at n.
    - There are 13 rooms. How many keys start with a 1? What does the program count?
  broken: 'size += Math.min(n, to) - from'
  fixed: 'size += Math.min(n + 1, to) - from'
  why: The range stops in front of "to", so it must end at n + 1 to contain n. The broken line forgets the last room in each group that is cut off.
---
A hotel has `n` rooms with the numbers from `1` to `n`. The keys hang on a long board, with one key on each hook. The hooks are numbered from `1` as well.

But the porter loves dictionaries and has sorted the keys like words. Two numbers are compared digit by digit from the left, and at the first difference, the smaller digit comes first. If one number is the beginning of the other one, the shorter one comes first. So `10` hangs before `2`, and `1` hangs before `10`.

Which key is on hook `k`?

There are `q` hotels like this, and you want to answer the question for each of them.

## Input

The first line has `q`. Each of the next `q` lines has `n` and `k` for one hotel.

## Output

For each hotel, print the number of the room whose key hangs on hook `k`, on its own line.

## Limits

- `1 ≤ q ≤ 2,000`
- `1 ≤ k ≤ n ≤ 100,000,000,000,000`
