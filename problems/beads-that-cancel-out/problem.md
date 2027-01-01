---
title: Beads that cancel out
level: medium
topic: linked-lists
added: 2027-01-02T01:10:00+06:00
summary: Go along a chain and take out stretches of beads whose numbers add up to 0. Which beads stay?
time: 1
memory: 256
samples: 2
notes:
  - The beads have the numbers 4, 2, -2, 1 in the order of the chain. Bead 1 stays. Then the beads 3 and 2 have the sum 0, so they are taken out. Bead 4 stays.
  - No stretch has the sum 0, so all beads stay.
hints:
  - Write down the total of all beads from the beginning up to each bead. What do you see at the two ends of a stretch with the sum 0?
  - If the total is the same at two beads, everything between them cancels out. For the longest stretch, which bead with the same total do you need?
  - Go along the chain once, and store for each total the last bead with it. In a second pass, jump from each total right behind its last bead. What is the total before the first bead?
quiz:
  options: [stacks, hashing, two-pointers]
  tell: >-
    The items are given as a chain, where each one knows only the next. To take out a stretch, the item before it is connected with the item behind it.
thinking:
  limits: >-
    The chain has up to 200,000 beads, and the longest stretch may be searched again at each of them. So comparing all pairs is too slow. Two passes along the chain are enough.
  slow: >-
    At each bead, go on to the end of the chain, add up the numbers, and remember the last place where the sum is 0.
  pattern: >-
    The same total at two places means that everything in between adds up to 0. So the totals turn a question about sums into a question about equal values.
  build: >-
    First pass: keep the total and store the current bead for this total. A later bead overwrites an earlier one. Second pass: begin with the total 0 before the chain. Jump to the last bead with this total, if there is one, and go to the bead behind it. This bead stays. Add its number to the total and repeat.
  corners: >-
    The very first bead can be part of a stretch that is taken out, so there must be a place before the chain with the total 0. All beads can go. A single bead with the number 0 is a stretch too. The numbers of the beads say nothing about their order in the chain.
complexity:
  time: O(n)
  space: O(n)
  why: The chain is passed twice, and each total is stored once.
method:
  name: Equal totals are the ends of a zero stretch
  spot:
    - A stretch with the sum 0 is wanted
    - Items are passed one after the other
    - The longest or last stretch counts
  steps:
    - Put an empty place before the first item.
    - Store the last place for each total.
    - Jump from each total to its last place.
    - Keep the item behind it.
  why: >-
    Let the total before a bead be t. A stretch that begins with this bead has the sum 0 exactly when the total at its end is t again. So the longest such stretch ends at the last bead with the total t. The second pass jumps right behind it. The bead there is not the beginning of another stretch with the sum 0, because the total t never comes again. So this bead stays, just as the rule says. Its own total is the next value to look at, and everything repeats. Totals from the first pass are still right, because a stretch with the sum 0 does not change the totals behind it.
ways:
  - name: Search the end from each bead
    time: O(n²)
    note: Exactly the rule from the text. Good for testing.
  - name: Map with the last place of each total
    time: O(n)
    note: Two passes, and no bead is looked at twice within a pass.
  - name: Take out while going
    time: O(n)
    note: When a total comes again, take out everything since its first place, also from the map. The same beads stay, but it is harder to see why.
tips:
  - For sums of stretches, write down the totals first. Two equal totals mean a sum of 0 in between.
  - Put an extra place before the first item of a chain. Then the first item is no special case.
  - In a linked list, never use the number of an item as its position.
twists:
  - change: The sum of a stretch must be a given number s.
    then: Look for the last place with the total t + s. But now taking out a stretch changes all later totals, so be careful.
  - change: Only stretches with at least two beads count.
    then: Beads with the number 0 need an extra check at the start of each jump.
  - change: You want as few beads as possible in the end.
    then: Jumping to the last place is not always the best then. Each bead leads from one total to the next, so search the shortest way in this network of totals.
practice:
  name: Remove Zero Sum Consecutive Nodes from Linked List
  url: https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/
bug:
  hints:
    - In the samples, the first bead of the chain always stays.
    - Try the numbers 1, 2, -3 and 4 in this order. What is the total before the first bead, and where does it come again?
  broken: 'let place = 0'
  fixed: 'let place = last.get(0) ?? 0'
  why: The total before the chain is 0, and a stretch can begin right there. The broken line never takes out the first bead.
---
A chain has `n` beads with the numbers `1` to `n`, but they are not in this order. Each bead knows which bead comes after it. On each bead there is a value, and it can be negative.

You go along the chain from the first bead. At each bead, you look for a stretch that begins with this bead and whose values add up to `0`. If there are several, you choose the longest one. You take out all beads of this stretch and go on with the bead behind it. If there is no such stretch, the bead stays, and you go on with the next one.

Which beads stay?

## Input

The first line has `n` and the number of the first bead. The second line has the values of the beads `1` to `n`. The third line has `n` numbers. They say for each bead which one comes after it, or `0` for the last bead.

## Output

Print the numbers of the beads that stay, in the order of the chain. If no bead stays, print `0`.

## Limits

- `1 ≤ n ≤ 200,000`
- each value is from `-1,000,000` to `1,000,000`
