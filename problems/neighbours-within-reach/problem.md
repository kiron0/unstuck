---
title: Neighbours within reach
level: hard
topic: trees
added: 2026-12-31T12:20:00+06:00
summary: Houses are joined by paths without any circles. How many pairs of houses are at most k metres apart?
time: 5
memory: 512
samples: 2
notes:
  - The pairs 2 and 3, 3 and 4, 2 and 4 are 1, 4 and 5 metres apart. All other ways are longer than 6 metres.
  - The only path is too long.
hints:
  - Choose one house. How would you count all pairs whose way leads through this house?
  - Write down the distances from it to all houses, and sort them. Then two fingers count the pairs with a sum of at most k. But some of these pairs do not really go through the house. Which ones?
  - Those in the same branch. Count them in the same way, and subtract them. Then remove the house, and do the same in each part. If you always choose a house in the middle, the parts are at most half as large.
quiz:
  options: [two-pointers, prefix-sums, union-find]
  tell: >-
    You count pairs in a tree by the length of their way. Each way leads through some house in the middle, so the tree can be split there again and again.
thinking:
  limits: >-
    There are up to 50,000 houses, so there are more than 1,000,000,000 pairs. Looking at each pair is too slow. Splitting in the middle gives about 16 levels, and each level needs one sort of all houses.
  slow: >-
    From each house, walk to all others and count those that are close enough. This is fine for about 3,000 houses.
  pattern: >-
    If you fix a house c, each pair is of one of two kinds. Its way leads through c, or both houses are in the same part after c is removed. The first kind is counted with distances from c, and the second kind is the same question for a smaller tree.
  build: >-
    Find the centre of the current part, which is a house whose removal leaves parts of at most half the size. Collect the distances from it, sort them, and count the pairs with a sum of at most k with two fingers. For each branch, collect the distances again, but still measured from the centre, count the pairs in the same way, and subtract them. Mark the centre as removed, and go on with each branch.
  corners: >-
    The distances in a branch must include the path from the centre to it, or you subtract the wrong pairs. The centre itself counts as a house with the distance 0. The tree can be one long line, so do not use a function that calls itself for each house. The answer can be larger than 1,000,000,000.
complexity:
  time: O(n log² n)
  space: O(n)
  why: Each house is in one part on each of at most log n levels, and on each level, the distances are sorted.
method:
  name: Split at the centre (centroid decomposition)
  spot:
    - Pairs in a tree and the length of their way
    - Far too many pairs
    - Ways through one fixed place are easy to count
  steps:
    - Find the centre of the part.
    - Count all pairs by their distances to it.
    - Subtract the pairs inside one branch.
    - Remove the centre, and repeat in each branch.
  why: >-
    Take any two houses. At the beginning, they are in the same part. At some moment, the centre lies on the way between them, or is one of them, and after that they are never in the same part again. At this moment, the sum of their distances to the centre is their real distance, so they are counted if they are close enough. They are in different branches, so they are not subtracted. At earlier moments, both were in the same branch. Then they were counted with a sum that is too large, but if so, they were subtracted with exactly the same sum. So each pair counts exactly once.
ways:
  - name: Walk from each house
    time: O(n²)
    note: Short and safe. Good for testing.
  - name: Join sorted lists from below
    time: O(n log² n)
    note: Each house keeps the distances of all houses below it in a tree. The smaller list is always put into the larger one.
  - name: Split at the centre
    time: O(n log² n)
    note: Only lists, sorting and two fingers.
tips:
  - Counting all pairs and subtracting the wrong ones is often easier than counting only the right ones.
  - After you remove the centre, you never look at it again. This one mark splits the tree by itself.
  - To find the centre, list the houses in the order of a walk, and add up sizes from the back. The first house from the back with at least half of all houses is the centre.
twists:
  - change: The number of paths on the way is limited too.
    then: Sort by length, and use a Fenwick tree for the number of paths while the fingers move.
  - change: You want the pairs with exactly k metres.
    then: Use a map from distance to count in place of sorting.
  - change: For each house, you want the number of houses within reach.
    then: Do the same counting, but add the result to each house with halving in the sorted list.
practice:
  name: Close Vertices
  url: https://codeforces.com/problemset/problem/293/E
bug:
  hints:
    - In the samples, it makes no difference from where the distances in a branch are measured.
    - Two houses in the same branch were counted with their distances from the centre. With which distances must they be subtracted?
  broken: 'pairs -= count(next, 0)'
  fixed: 'pairs -= count(next, length)'
  why: The pairs were counted by their distances to the centre. The broken line measures from the first house of the branch, so the sums are smaller, and too many pairs are subtracted.
---
In a village, `n` houses are joined by `n - 1` paths. You can get from every house to every other house, and there is only one way to do so without walking a path twice.

A child may visit friends only if they live close enough. The way between both houses can be at most `k` metres long.

How many pairs of houses are close enough? Each pair counts once.

## Input

The first line has `n` and `k`. Each of the next `n - 1` lines has three numbers for one path, the two houses and the length in metres.

## Output

Print the number of pairs of houses with a way of at most `k` metres.

## Limits

- `2 ≤ n ≤ 50,000`
- `1 ≤ k ≤ 1,000,000,000`
- each length is from `1` to `100,000`
