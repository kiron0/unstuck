---
title: The happiest walk
level: medium
topic: trees
added: 2026-12-30T10:20:00+06:00
summary: Some places in the park make you happy, and some have wasps. Find the walk with the largest total and the fewest places.
time: 3
memory: 256
samples: 2
notes:
  - Walk from place 4 over 3 and 5 to place 6. That gives 2 + 5 - 1 + 6 = 12. The wasps at place 5 are worth it.
  - The walk from place 1 over 2 to place 4 gives 6. You could go on to place 5, but it adds nothing and makes the walk longer.
hints:
  - Every walk has one place that is closest to the entrance of the park, if you choose some place as the entrance. How does the walk look from there?
  - From this highest place, the walk goes down into at most two different branches. For each branch, you only need the best way that starts at its top.
  - Work from the outside to the inside. For each place, keep its two best branches and leave out those that make the total smaller. Two branches and the place form a walk, but only the place and one branch can be passed on.
quiz:
  options: [queues, number-theory, bits]
  tell: >-
    The park is connected and has no circles, and the best walk is made of the best parts below one place. So every place can get its answer from its branches.
thinking:
  limits: >-
    There are up to 200,000 places, so there are about 20 billion walks. You need a way that looks at each path only a few times.
  slow: >-
    Start at each place, walk to all others and add up the numbers on the way. That is about n × n steps.
  pattern: >-
    Hang the park up at place 1. Then each walk has exactly one highest place. If you find the best walk for each highest place, you have seen all of them.
  build: >-
    Visit the places from the outside to the inside. The best way down from a place is its own number plus its best branch, if this branch is above zero. The best walk with this place on top is its own number plus its two best branches. Pass only the way down to the place above. To get the fewest places too, multiply each number by a large value and take 1 away. Then each place costs a tiny bit, and one comparison is enough.
  corners: >-
    The numbers can all be negative, but the walk needs at least one place, so do not start with zero as the best total. The park can be one long line, so avoid deep recursion. A branch with a total of zero only makes the walk longer.
complexity:
  time: O(n)
  space: O(n)
  why: Each place is visited once and each path is looked at twice. The order of the visits and the best branches need a few lists of length n.
method:
  name: Best way down, best walk on top
  spot:
    - A tree with values on its points or lines
    - The best path may start and end anywhere
    - Values can be negative
  steps:
    - Choose a root and find an order from the outside to the inside.
    - For each point, keep the two best branches above zero.
    - Join both of them to check a full path.
    - Pass on only the better one.
  why: >-
    Take the best walk and its highest place. Below it, the walk goes into at most two branches, and each part is a way down from the top of a branch. If one of these ways were not the best of its branch, you could replace it and get a better walk. The two parts are in different branches, so they can be chosen separately. So the best walk with this place on top is found, and as every walk has a highest place, no walk is missed.
ways:
  - name: Walk from each place
    time: O(n²)
    note: Good for a few thousand places.
  - name: Two best branches
    time: O(n)
    note: Works with negative numbers and in any tree.
  - name: Two long searches
    time: O(n)
    note: Go to the farthest place and from there to the farthest again. This finds the longest path, but it fails as soon as numbers can be negative.
tips:
  - Keep apart what you check and what you pass on. A walk with two branches cannot be made longer at the top.
  - Two goals can often be put into one number. Make the first goal so large that the second one can never change its order.
  - Write a test in which all numbers are negative. It finds the most common mistake in this kind of task.
twists:
  - change: The walk must end at outer places only.
    then: A branch can no longer be left out. Use minus infinity for ways that do not exist, and join two branches only where there are two.
  - change: You want the best walk for each place that passes through it.
    then: Go through the tree a second time, from the inside to the outside, and pass the best way up to each branch.
  - change: The happiness of a place changes from time to time.
    then: Split the tree into long chains and keep the best parts of each chain in a segment tree.
practice:
  name: Binary Tree Maximum Path Sum
  url: https://leetcode.com/problems/binary-tree-maximum-path-sum/
bug:
  hints:
    - In both samples, there are places with a number above zero.
    - Think of a park where every place has wasps. You still have to visit one of them.
  broken: 'let best = 0'
  fixed: 'let best = -Infinity'
  why: The broken line starts with a total of zero, which would be a walk without any place. If all numbers are below zero, this walk wins, but it is not allowed.
---
A park has `n` places, joined by `n - 1` paths. You can get from each place to each other one. You know how much you like each place. It is a number, and it is below zero if there are wasps or a loud road.

You want to go for a walk. You can start and end anywhere, but you do not visit a place twice. You visit at least one place. The walk is as happy as the sum of the numbers of all places that you visit.

How happy can a walk be? And how few places do you need for that?

## Input

The first line has `n`. The second line has the numbers of places `1` to `n`. Each of the next `n - 1` lines has two places that are joined by a path.

## Output

Print the largest possible sum, and the smallest number of places in a walk with this sum.

## Limits

- `1 ≤ n ≤ 200,000`
- each number is from `-10,000` to `10,000`
