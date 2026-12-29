---
title: Follow the detours
level: easy
topic: linked-lists
added: 2026-12-30T02:20:00+06:00
summary: Each note of a treasure hunt leads to the next one, and some also start a detour. In which order do you find them?
time: 1
memory: 256
samples: 2
notes:
  - Note 2 starts a detour to note 4. After that, you go on to note 3.
  - Note 3 is on a detour from note 1, and it starts another detour to note 2. When both are done, note 4 comes last.
hints:
  - Follow the notes with a finger. When you start a detour, what do you have to remember so that you can come back later?
  - Detours can begin on other detours. Which of the remembered places do you need first when a trail ends?
  - The newest one, so a stack works. But you can also change the trail itself. Put the whole detour between the note and its next note. Then you only follow one single trail.
quiz:
  options: [binary-search, geometry, heaps]
  tell: >-
    Each item only knows the item after it. Whole pieces of such a trail can be put in between by changing two links.
thinking:
  limits: >-
    There are up to 200,000 notes, and detours can be inside each other just as deep.
  slow: >-
    Build the list for each detour, and copy it into the list of the trail around it. With deep detours, the same notes are copied again and again.
  pattern: >-
    To put one chain into another one, you do not have to move any items. It is enough to change the link at the front and the one at the end.
  build: >-
    Follow the trail from note 1. If the current note starts a detour, walk to the end of this detour. Link this end to the old next note, and link the current note to the first note of the detour. Then go on as if nothing had happened. Detours inside the detour are handled when you get to them.
  corners: >-
    A detour can start at the last note of a trail. Then there is nothing to come back to, and this link stays empty. The detour is done before the next note, not after it. With deep detours, a function that calls itself can run out of stack.
complexity:
  time: O(n)
  space: O(1)
  why: Each note is visited once, and it is passed at most once more while you look for the end of a detour. Apart from the links and the result, no memory is needed.
method:
  name: Put a chain in between
  spot:
    - Items are linked, and some start a chain of their own
    - Everything should become one single chain
    - Memory is short, or the nesting is deep
  steps:
    - Walk along the chain.
    - If an item has a side chain, find its end.
    - Link this end to the old next item.
    - Link the item to the start of the side chain.
  why: >-
    After each change, the trail from the current note on has the right order for everything that is already put in. The detour stands directly behind its note, and the old next note stands behind the end of the detour, exactly as the rule says. When you walk on, you meet the notes of the detour one by one, so detours that begin there are put in before you pass them. Notes are never lost, because the link to the old next note is saved at the end of the detour before it is replaced.
ways:
  - name: Copy lists into lists
    time: O(n²)
    note: Simple, but slow with deep detours.
  - name: A stack of places to come back to
    time: O(n)
    note: Take a note, put its next note on the stack, and then its detour. Easy to remember.
  - name: Change the links
    time: O(n)
    note: No extra memory, but the original links are gone after that.
tips:
  - The order is the same as in a walk through a tree. The detour is the first child, and the next note is the second one.
  - With a stack, put the next note in first and the detour second. The last one in comes out first.
  - Draw four boxes and the two links that change. This is the best protection against lost items.
twists:
  - change: Links also go backwards.
    then: Change four links in place of two. The first note of the detour and the old next note get new links back.
  - change: All detours are done after the main trail, level by level.
    then: Use a queue in place of the stack.
  - change: After printing, everything must be as it was before.
    then: Use the stack, or remember the end of each detour so that you can cut it off again.
practice:
  name: Flatten a Multilevel Doubly Linked List
  url: https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/
bug:
  hints:
    - In the samples, each detour has only a single note on its own trail.
    - A detour leads over three notes. Behind which one do you go back to the old trail?
  broken: 'next[detour[note]] = next[note]'
  fixed: 'next[end] = next[note]'
  why: The broken line links the first note of the detour back to the old trail. All other notes of the detour are cut off and never found.
---
For a treasure hunt, `n` notes are hidden in a park. You start at note `1`. On each note, you can read where the next note is. The last note of a trail has no next note.

Some notes also tell you about a detour. This is a trail of its own that begins at another note. The rules for a detour are simple. First walk the whole detour until its end, and only then go on to the next note of the old trail. On a detour, there can be notes with detours, too, and the same rules hold there.

In which order do you find the notes?

## Input

The first line has `n`. Line `i` of the next `n` lines has two numbers for note `i`. The first one is the next note, and the second one is the first note of its detour. A `0` means that there is none.

## Output

Print the notes in the order in which you find them.

## Limits

- `1 ≤ n ≤ 200,000`
- you find each note exactly once
