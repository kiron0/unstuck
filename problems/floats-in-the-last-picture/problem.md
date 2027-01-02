---
title: Floats in the last picture
level: easy
topic: linked-lists
added: 2027-01-02T16:20:00+06:00
summary: A chain of floats drives away. Take out every float that hides behind a taller one.
time: 1
memory: 256
samples: 2
notes:
  - The floats drive in the order 3, 1, 4, 2 with the heights 4, 6, 3 and 5. Float 1 is the highest one. Float 4 is hidden by float 2, and float 3 is hidden by float 1.
  - The heights in the order of the parade are 2, 4 and 7. The last float hides both others.
hints:
  - Each float knows only the one behind it. From which end of the parade would the question be easy?
  - Suppose you could walk from the last float to the first one. What would you have to remember on the way?
  - Turn all links around while you walk to the end. Then walk back, leave out the hidden floats, and turn the links again.
quiz:
  options: [stacks, queues, two-pointers]
  tell: >-
    Each item knows only the next one, and items have to be taken out of the chain without moving the others.
thinking:
  limits: >-
    There are up to 200,000 floats. Looking at all floats behind each float could take 20,000,000,000 steps. Two walks through the chain are enough.
  slow: >-
    For each float, walk to the end of the chain and look for a taller one.
  pattern: >-
    Everything depends on what comes later. So go backwards, and then the later ones are already known.
  build: >-
    Walk through the chain and turn each link around, so that each float points to the one in front of it. At the end, you stand at the last float. Now walk back and remember the largest height so far. If a float is lower than this, leave it out. Otherwise, it stays. Let it point to the float that was kept last, and it becomes the new beginning of the kept chain. At the end, read this chain from its beginning.
  corners: >-
    The last float always stays. A float with the same height as one behind it is not hidden, so it stays too. Save the next float before you change a link, because otherwise the rest of the chain is lost.
complexity:
  time: O(n)
  space: O(1)
  why: This is the extra space beside the chain. Each float is visited twice.
method:
  name: Turn, filter, turn back
  spot:
    - Links go in one direction only
    - Each item depends on later ones
    - Items have to leave the chain
  steps:
    - Turn all links around.
    - Walk back with the largest value.
    - Skip items that are smaller.
    - Link the kept ones in the old order.
  why: >-
    A float is hidden exactly if some later float is taller. This is the same as saying that the largest height behind it is above its own height. On the way back, we visit the floats from the last one to the first one. So at each float, the remembered height is exactly the largest height of all floats behind it. This makes each decision right. Each kept float is put in front of the kept ones, and these all stand behind it in the parade. So the order of the parade does not change. Floats that are left out need no work, because nothing points to them any more.
ways:
  - name: Look ahead from each float
    time: O(n²)
    note: Good for testing.
  - name: Turn the chain twice
    time: O(n)
    note: Needs no extra lists.
  - name: A stack
    time: O(n)
    note: Walk forward only. Before you add a float, remove all lower ones from the end of the stack. What is left at the end is the answer.
tips:
  - If each answer depends on what comes later, go from the back.
  - A chain with links in one direction can be walked backwards after you turn it around.
  - Ask what should happen with equal values before you write a comparison.
twists:
  - change: A float with the same height as a later one is hidden too.
    then: Keep a float only if it is really taller than all later ones.
  - change: You want to know how many floats are hidden by each float.
    then: Use the stack, and count what each float removes, together with the counts of the removed ones.
  - change: The camera stands in front of the parade.
    then: Then no turning is needed. Walk forward with the largest height so far.
practice:
  name: Remove Nodes From Linked List
  url: https://leetcode.com/problems/remove-nodes-from-linked-list/
bug:
  hints:
    - In the samples, no two floats have the same height.
    - Let two floats with the height 5 drive one behind the other. Is the one in front hidden?
  broken: 'if (heights[float - 1] > highest) {'
  fixed: 'if (heights[float - 1] >= highest) {'
  why: Only a taller float hides another one. The broken line also leaves out floats that are as high as the highest one behind them.
---
A parade drives away from you along a straight road. It has `n` floats, one behind the other. Each float knows only which float comes after it.

At the end, you stand behind the last float and take a picture. A float is hidden if at least one float behind it is taller. All other floats can be seen in the picture. If two floats have the same height, they do not hide each other.

Take all hidden floats out of the chain, and print the floats that are left, in the order of the parade.

## Input

The first line has `n` and the number of the first float in the parade. The second line has `n` heights, for float 1 up to float `n`. The third line has `n` numbers. They tell for each float which one comes after it, and 0 stands for the end of the parade.

## Output

Print the numbers of the floats that are left, in one line.

## Limits

- `1 ≤ n ≤ 200,000`
- each height is from `1` to `1,000,000,000`
- the chain holds every float exactly once
