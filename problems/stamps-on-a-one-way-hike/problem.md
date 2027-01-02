---
title: Stamps on a one-way hike
level: hard
topic: graphs
added: 2027-01-02T11:20:00+06:00
summary: Each hut has a stamp with a letter. What is the most equal letters on one hike along one-way paths?
time: 2
memory: 256
samples: 2
notes:
  - The hike over the huts 1, 3, 4 and 5 gives the stamps a, a, c and a. So the letter a comes up 3 times.
  - The huts 1, 2 and 3 form a circle, so a hike never has to end.
hints:
  - Fix one letter, for example a. What would you like to know for each hut, so that you can go on to the next huts?
  - In which order should you visit the huts, so that everything about a hut is known before you leave it? What happens to this order if there is a circle?
  - Do this for all 26 letters at the same time. Each hut keeps 26 numbers. What do you do if two paths come into the same hut?
quiz:
  options: [dynamic-programming, hashing, shortest-paths]
  tell: >-
    Links go in one direction, and each point needs the final values of all points before it. So the points are handled in an order that follows the links.
thinking:
  limits: >-
    There are up to 100,000 huts and 100,000 paths, but the number of different hikes can be gigantic. There are only 26 letters, so 26 numbers for each hut are fine.
  slow: >-
    Start at each hut, walk all possible ways, and count the letters on each of them.
  pattern: >-
    For one letter, the best count at a hut depends only on the best counts of the huts just before it.
  build: >-
    Count for each hut how many paths come in. Put all huts without such a path into a list. Take the next hut from the list, and add 1 to its number for its own letter. This is a possible answer. Then pass all 26 numbers on to each hut that can be reached with one path, and keep the larger one each time. Cross out this path. If a hut has no more paths that come in, put it into the list. At the end, if some huts were never in the list, there is a circle.
  corners: >-
    A hut can have many paths that come in, so always keep the larger number. A path from a hut to itself is a circle as well. A hike can also be a single hut, so without circles the answer is at least 1. The best letter at the end does not have to be the letter of the last hut, but the largest number always appears first at a hut with this letter.
complexity:
  time: O(26 × (n + m))
  space: O(26 × n)
  why: Each path passes on 26 numbers exactly once.
method:
  name: Pass the best counts along the order
  spot:
    - Links go only one way
    - The best way to each point is wanted
    - There are only a few kinds to count
  steps:
    - Begin with points without links that come in.
    - Finish a point with its own kind.
    - Pass its numbers on and keep the larger ones.
    - Check that every point was finished.
  why: >-
    Fix a letter. Every hike to a hut comes over one of the huts just before it, or begins there. So the best count for this hut is the best count of these huts, plus 1 if the hut has the letter itself. A hut gets into the list only after all huts before it have passed on their numbers, so its numbers are final at that time. The answer is the largest count over all letters and all hikes. The huts of a circle wait for each other, so none of them ever gets into the list. And if there is no circle, there is always a hut whose huts before it are all finished, so every hut gets its turn. This shows that the number of finished huts tells us if there is a circle.
ways:
  - name: All hikes
    time: O(2ⁿ)
    note: For very small networks. Good for testing.
  - name: One letter at a time
    time: O(26 × (n + m))
    note: Find the order once, and then go through it 26 times with one number for each hut.
  - name: All letters together
    time: O(26 × (n + m))
    note: Each hut keeps 26 numbers. It is a single walk over the network.
tips:
  - If links only go one way, look for an order in which each point comes after all points before it.
  - A small number of kinds, like 26 letters, can be a factor in the running time.
  - The same walk that gives the order also finds circles. Count the points that were finished.
twists:
  - change: You want the longest hike with at most two different letters.
    then: Keep the best count for each pair of letters.
  - change: Circles are allowed, but the stamp of each hut counts only once.
    then: First shrink each group of huts that can all reach each other. Such a group gives all its stamps at once, and the rest is the same.
  - change: You want to know how many hikes reach the best count.
    then: Keep for each letter the best count and the number of hikes with it, and add the numbers if the counts are equal.
practice:
  name: Largest Color Value in a Directed Graph
  url: https://leetcode.com/problems/largest-color-value-in-a-directed-graph/
bug:
  hints:
    - In the samples, it does not matter in which order the paths come into a hut.
    - Let a short way with good letters and a long way with other letters end at the same hut. Which numbers stay at this hut?
  broken: 'best[26 * next + letter] = best[26 * hut + letter]'
  fixed: 'best[26 * next + letter] = Math.max(best[26 * next + letter], best[26 * hut + letter])'
  why: If two paths come into a hut, the larger number must stay. The broken line always takes the number that comes last.
---
In the mountains, there are `n` huts and `m` paths. Each path can only be used in one direction. Each hut has a stamp with one letter.

You start a hike at any hut, follow as many paths as you like, and get the stamp of each hut that you visit, the first and the last one too. In the end, you look for the letter that you have most often.

How often can you have one letter at most? If there is a way to walk in a circle, print `-1`.

## Input

The first line has `n` and `m`. The second line has a word with `n` letters, where letter `i` is the stamp of hut `i`. Then `m` lines follow with `a` and `b`, for a path from hut `a` to hut `b`.

## Output

Print the largest number of equal letters on one hike, or `-1`.

## Limits

- `1 ≤ n ≤ 100,000`
- `0 ≤ m ≤ 100,000`
- the letters are from `a` to `z`
