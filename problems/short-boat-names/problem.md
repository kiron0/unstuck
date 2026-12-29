---
title: Short boat names
level: medium
topic: stacks
added: 2026-12-29T07:16:00+06:00
summary: A boat has room for only a few letters of its name. Remove letters so that it comes first in the harbour list.
time: 1
memory: 256
samples: 2
notes:
  - Remove "m", "r" and "g". No other choice of four letters is earlier in the alphabet.
  - Only one letter may stay, so take the first one of the alphabet.
hints:
  - Which letter of the short name matters most? What would you like to have there?
  - Go through the name from left to right. When a letter comes that is earlier in the alphabet than the one before it, the name gets better if you remove the one before it.
  - After that, the next letter before it may be removable for the same reason. The letters that you keep are a stack. Take letters off the top while they are larger than the new one, and stop when no more letters may be removed.
quiz:
  options: [two-pointers, dynamic-programming, binary-search]
  tell: >-
    A new letter makes some of the last kept letters useless, always starting with the newest one. What you keep grows and shrinks only at its end.
thinking:
  limits: >-
    The name has up to 300,000 letters, and maybe half of them have to go. You can look at each letter only a few times.
  slow: >-
    Remove one letter at a time. For each one, search from the start for the first letter that is larger than the next one. That goes through the name again and again.
  pattern: >-
    Names are compared from the left, so an early place is worth more than all later ones together. A larger letter directly before a smaller one is always bad, as long as you may still remove something. After it is gone, the search does not have to start again, because only the letter before it has a new neighbour.
  build: >-
    Count how many letters must go. Then go through the name. While there are letters to remove and the top of the stack is larger than the new letter, take the top off. Then put the new letter on the stack. At the end, keep only the first `m` letters.
  corners: >-
    If the letters only grow, nothing is ever taken off, and the stack is too long at the end. Its last letters are the largest ones, so cut it there. Equal letters stay, because removing one of them brings no gain yet. If all letters fit, the name does not change.
complexity:
  time: O(n)
  space: O(n)
  why: Each letter is put on the stack once and taken off at most once.
method:
  name: Stack with a limited number of removals
  spot:
    - You remove or keep a fixed number of items, and the order stays
    - The result is compared from the left, like words or numbers
    - A new item can make the last ones look bad
  steps:
    - Work out how many items may go.
    - For each new item, take worse items off the top while you may.
    - Put the new item on the stack.
    - Cut off what is too much at the end.
  why: >-
    Think of the first place where a letter is larger than the next one. All letters before it are in order. If you remove this letter, a smaller one takes its place, and everything before it stays the same. If you remove any other letter, this place gets the same letter or a larger one. So this removal is the best, and the same is true for each one after it. If there is no such place, the letters are in order, and the last one is the best to remove.
ways:
  - name: All choices of letters
    time: O(2^n)
    note: Only for a check with short names.
  - name: Remove one letter at a time
    time: O(n²)
    note: Right, but it starts from the beginning each time.
  - name: The smallest letter in a window for each place
    time: O(n)
    note: For each place of the result, look at the letters that still leave enough for the rest. A sliding minimum does this.
  - name: A stack
    time: O(n)
    note: Shortest, and it reads the name only once.
tips:
  - Decide what happens with equal items, and test a name like "aaa".
  - A counter for the removals is safer than comparing lengths in the middle of the loop.
  - Whenever new items make old ones useless from the end, think of a stack.
twists:
  - change: Digits in place of letters, for the smallest number
    then: The same stack works. Remove zeros at the front at the very end, and print 0 if nothing is left.
  - change: The name should come last in the list
    then: Take the top off while it is smaller than the new letter.
  - change: Each letter may stay only once, and every letter that appears must stay
    then: A letter may be taken off only if it comes again later. Count what is still ahead.
practice:
  name: Remove K Digits
  url: https://leetcode.com/problems/remove-k-digits/
bug:
  hints:
    - In the samples, all letters that have to go are taken off by a smaller one.
    - What is the result for "abc" with room for two letters?
  broken: 'return kept.join("")'
  fixed: 'return kept.slice(0, m).join("")'
  why: If the letters are in order, no letter is ever taken off. The stack is then longer than the room on the boat, and its end must be cut off.
---
Every boat in a harbour has its name painted on the side. A new boat has a name with `n` letters, but there is only room for `m` of them. So the owner has to leave out some letters. The others stay in their order.

The harbour list is sorted like a dictionary, and the owner wants to be as early in it as possible. Find the best name with exactly `m` letters.

## Input

The first line has `n` and `m`. The second line has the full name in small letters from `a` to `z`.

## Output

Print the best short name.

## Limits

- `1 ≤ m ≤ n ≤ 300,000`
