---
title: Letters in the sorting tree
level: medium
topic: trees
added: 2026-12-30T19:30:00+06:00
summary: Each new letter goes left or right through a tree of boxes until it finds an empty one. How many boxes does it pass?
time: 2
memory: 256
samples: 2
notes:
  - Letter 60 passes 50. Letter 56 passes 50 and 60. Letter 20 passes only 50. Letter 57 passes 50, 60 and 56.
  - Each letter has a larger number than all before, so it passes all of them.
hints:
  - If the numbers come in increasing order, walking through the tree passes all earlier boxes. So the walk itself is the slow part. What decides where a letter ends up?
  - Look at the letters that are already in the tree. The new letter lies between two of them, the next smaller one and the next larger one. Its box always hangs below one of these two.
  - It hangs below the one that is deeper. So the answer is the larger of both counts plus 1. To find the two neighbours for every letter, sort all letters and take them out in the opposite order.
quiz:
  options: [bits, shortest-paths, prefix-sums]
  tell: >-
    Smaller goes left, and larger goes right. This is a search tree, and each new item gets a place below one of its two neighbours in the sorted order.
thinking:
  limits: >-
    There are up to 200,000 letters. If they come in order, the tree is one long chain, and walking takes 20,000,000,000 steps in total.
  slow: >-
    Build the tree with real boxes and walk down for each letter. For letters in a random order, this is even fast. But the worst order makes it too slow.
  pattern: >-
    The tree is only a picture of the sorted order. The new letter falls into the gap between two neighbours, and each gap has exactly one empty box.
  build: >-
    Sort the letters and link each one with its two neighbours. Then go through the letters from the last to the first. When you take a letter out of the chain, its links show the neighbours at the time when it came. Join these two with each other. After that, go through the letters from the first to the last. The count of a letter is the larger count of its two neighbours plus 1.
  corners: >-
    The first letter has no neighbours and passes no box. A letter that is smaller or larger than all others has only one neighbour. An extra place with the count -1 at both ends handles all of this.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting is the largest part. Taking out the letters and counting needs a fixed number of steps for each one.
method:
  name: Neighbours at the time of arrival
  spot:
    - Items are added one by one
    - For each one, the next smaller and next larger earlier item is needed
    - All items are known before you answer
  steps:
    - Sort all items and link neighbours.
    - Remove the items from the last to the first.
    - The links at the moment of removal are the wanted neighbours.
    - Use them from the first item to the last.
  why: >-
    Take the two neighbours L and R of a new letter x. No other letter lies between them. When the later one of L and R came into the tree, it had to pass the earlier one, because no letter between them could send them to different sides. So the deeper one is below the other. The letter x walks to the deeper one, because all boxes on the way send x and this letter to the same side. The only exceptions would be numbers between x and it, and there are none. Its free side towards x is empty, because a letter there would lie between L and R. So x takes this box.
ways:
  - name: Walk through real boxes
    time: O(n²)
    note: Fast for random orders, but slow for sorted ones. Good for testing.
  - name: Sorted set of earlier letters
    time: O(n log n)
    note: C++ and Java have such a set. It also works when the letters are not known before.
  - name: Take them out in the opposite order
    time: O(n log n)
    note: Only sorting and a chain with two links are needed.
tips:
  - When adding is hard and removing is easy, start with everything and go backwards.
  - A chain with links to both sides can remove an item in one step. Its own links still show the old neighbours afterwards.
  - Draw the tree for 50, 60, 56, 20 and 57, and write the sorted order below it. The gaps in the order are exactly the empty boxes.
twists:
  - change: Print the parent of each letter in the tree.
    then: The parent is the deeper one of the two neighbours.
  - change: Two letters can have the same number, and equal ones go to the right.
    then: Sort by the number first and then by the time of arrival. Then all letters are different again.
  - change: How deep is the whole tree at the end?
    then: Take the largest count of all letters and add 1.
practice:
  name: Binary Search Tree
  url: https://open.kattis.com/problems/bst
bug:
  hints:
    - In the samples, the nearer neighbour is always the deeper one.
    - Put in 10, 50 and 20. Which neighbour of 20 has a nearer number, and below which one does it hang?
  broken: 'const box = Math.abs(letters[i] - letters[below[i]]) < Math.abs(letters[i] - letters[above[i]]) ? below[i] : above[i]'
  fixed: 'const box = passed[below[i]] > passed[above[i]] ? below[i] : above[i]'
  why: The broken line hangs the letter below the neighbour with the nearer number. But the distance does not matter in this tree. The letter only asks for smaller or larger, and it always ends up at the neighbour that is deeper.
---
A post office sorts letters with a tree of boxes. Each box has room for one letter. Every letter has a number, and all numbers are different.

A new letter starts at the top box. If the box is empty, the letter goes in. Otherwise, it passes this box. If its number is smaller than the number in the box, it goes on to the next box on the lower left. If it is larger, it goes to the next box on the lower right. There, the same happens again, until an empty box is found.

At the start, all boxes are empty. `n` letters come one after another. For each letter, count how many full boxes it passes.

## Input

The first line has `n`. The second line has the numbers of the letters in the order in which they come.

## Output

Print `n` numbers, the number of full boxes that each letter passes.

## Limits

- `1 ≤ n ≤ 200,000`
- each number is from `1` to `1,000,000,000`, and all of them are different
