---
title: Jelly beans in a tube
level: easy
topic: stacks
added: 2026-12-31T03:30:00+06:00
summary: Jelly beans fall into a tube. When k equal ones touch, they vanish at once. Which ones are left at the end?
time: 1
memory: 256
samples: 2
notes:
  - The three beans b vanish as soon as the third one falls. After that, the last a lies on the two other ones, but the c is between, so nothing more happens.
  - There are never two equal beans next to each other.
hints:
  - Which beans can a new bean touch? Can it change anything deep down in the tube?
  - When some beans vanish, the next bean falls onto an older one. What would you like to know about this older bean without counting again?
  - Store for each bean how many equal beans lie in a row up to this one. A new bean gets this number from the bean below plus 1, or it starts with 1. If the number is k, take the top k beans away.
quiz:
  options: [queues, two-pointers, strings]
  tell: >-
    Everything happens at the open end. New things come there, and old things show up again when newer ones are gone.
thinking:
  limits: >-
    There are up to 200,000 beans. If you look through the whole tube after each change, this can take 200,000 × 200,000 steps. Each bean should be touched only a few times.
  slow: >-
    Let all beans fall one by one. After each one, count the equal beans at the top by going down. With long rows of equal beans, this counts the same ones again and again.
  pattern: >-
    The part of the tube below the top never changes. So a number that was right when a bean fell is still right when this bean is at the top again.
  build: >-
    Keep two piles, one with the beans and one with the numbers. For each new bean, look at the top. If it is the same kind, the number is one more than the number there. Otherwise, it is 1. Put both on the piles. If the number is k, remove k entries from both piles.
  corners: >-
    After beans vanish, the bean at the top can be the same kind as the next one, and the counting must go on there. If nothing is left, print a minus sign. If k is larger than the number of beans, nothing ever vanishes.
complexity:
  time: O(n)
  space: O(n)
  why: Each bean is put on the piles once and removed at most once.
method:
  name: Pile with a counter
  spot:
    - Equal neighbours vanish
    - Older neighbours meet after that
    - Everything happens at one end
  steps:
    - Look at the top of the pile.
    - Compute the number for the new item from it.
    - Put the item and its number on the pile.
    - Remove the group when it is complete.
  why: >-
    After each step, the pile holds exactly the beans in the tube, and each number says how many equal beans lie in a row that ends there. For a new bean, this is clear from the bean below. If k beans are removed, the beans under them are the same as before these k fell, so their numbers are still right. A group of k can only be completed by the newest bean, because everything else was checked earlier. So no group is missed, and none is removed too early.
ways:
  - name: Count from the top each time
    time: O(n × k)
    note: Correct, but slow if k is large.
  - name: Search the text for groups again and again
    time: O(n²)
    note: Remove any group of k until none is left. The result is the same, whatever the order is.
  - name: Pile with a counter
    time: O(n)
    note: One walk, and nothing is counted twice.
tips:
  - If you store something with each item of a pile, it is still right when the item comes to the top again. Use this to avoid counting.
  - Both piles must always have the same height. Change them together.
  - Groups on the pile work too. Store a kind and how many of it, and the pile gets shorter.
twists:
  - change: Groups with k or more beans vanish, and they vanish only after all beans have fallen.
    then: This is another game. Build rows of equal beans first, and then remove them while neighbours join.
  - change: You want to know the largest height of the tube.
    then: Look at the height of the pile after each bean and keep the largest value.
  - change: Two different kinds also vanish when they touch, like an open and a closed bracket.
    then: Compare the new item with the top, and remove the top if they fit.
practice:
  name: Remove All Adjacent Duplicates in String II
  url: https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/
bug:
  hints:
    - In the samples, no bean falls onto an equal one right after others have vanished.
    - Take abba with k = 2. After both b are gone, what lies under the last a?
  broken: 'const count = beans[i - 1] === bean ? counts[counts.length - 1] + 1 : 1'
  fixed: 'const count = tube[tube.length - 1] === bean ? counts[counts.length - 1] + 1 : 1'
  why: The broken line compares the new bean with the bean that fell just before. But this one may have vanished. The new bean touches the bean at the top of the tube, and this is the one to compare with.
---
Jelly beans fall into a narrow tube, one after another, and pile up. Each kind of bean is written as a small letter.

As soon as `k` equal beans lie directly on each other, they vanish. This happens at once, before the next bean falls. The next bean then falls onto what is left.

Which beans are in the tube at the end?

## Input

The first line has `k`. The second line has the beans in the order in which they fall, as one word with small letters from `a` to `z`.

## Output

Print the beans that are left, from the bottom to the top, as one word. If the tube is empty, print `-`.

## Limits

- there are from `1` to `200,000` beans
- `2 ≤ k ≤ 200,000`
