---
title: Eyes closed typing
level: medium
topic: linked-lists
added: 2026-12-30T06:20:00+06:00
summary: Letters, arrows, the delete key and jumps to both ends, all without looking. What is on the screen in the end?
time: 1
memory: 256
samples: 2
notes:
  - After "cat", the cursor goes one step left, and "r" comes before the t. Then it jumps to the front, and "s" comes first.
  - After "helo", one letter is deleted, and then "p" comes. At the right end, the right arrow does nothing.
hints:
  - Keep the whole text in a list. Then a letter in the middle moves all letters behind it. How often can this happen?
  - Which letters must know about a new letter? Only the two next to it do. So how can each letter remember its neighbours?
  - Give each letter a note with the letter before it and the one after it. The cursor is just the letter to its left. Then each key changes only a few notes.
quiz:
  options: [binary-search, number-theory, two-pointers]
  tell: >-
    All changes happen at one place that moves around. If things only know their neighbours, a change there does not touch the rest.
thinking:
  limits: >-
    There are up to 200,000 keys. If each one moves up to 100,000 letters, these are 20 billion moves.
  slow: >-
    Keep the text as a normal string, and cut and join it at the cursor for each key.
  pattern: >-
    Nobody asks for the letter number 500. You only work at the cursor. So you do not need places with numbers, only neighbours.
  build: >-
    Use two lists, before and after, with one entry for each letter. Entry 0 stands for the frame of the screen, so the text is a ring that begins and ends there. The cursor is the number of the letter to its left, or 0. A new letter goes between the cursor and the letter after it, and then the cursor is the new letter. To delete, connect both neighbours of the cursor letter, and step back.
  corners: >-
    At the front, the left arrow and the delete key do nothing. At the end, the right arrow does nothing. When you delete, change the notes of both neighbours. The text can be empty, and then only the cursor is printed.
complexity:
  time: O(n)
  space: O(n)
  why: Each key changes at most four notes. At the end, you walk through the ring once.
method:
  name: Neighbours and a cursor
  spot:
    - Add and remove at one place that moves in small steps
    - The place in the row is never asked by number
    - Jumps go only to the ends
  steps:
    - Give each item a note for each neighbour.
    - Use one extra item as the frame, so that there are always neighbours.
    - Let the cursor point to an item.
    - Change the notes on both sides with each change.
  why: >-
    The ring always describes the text. If you follow the after notes from the frame, you read all letters and come back to the frame. A new letter changes exactly the two connections next to it, and so the rest of the ring stays right. The before notes are always the same ring in the other direction, as long as both are changed together. The frame makes the front and the end into normal places, because even an empty text has the frame as its neighbour on both sides.
ways:
  - name: Cut and join a string
    time: O(n²)
    note: Fine for short texts, and good for checking.
  - name: Two stacks
    time: O(n + jumps × length)
    note: One stack for the letters before the cursor and one for those behind it. Very short code, but each jump to an end can move the whole text.
  - name: Ring of neighbours
    time: O(n)
    note: Each key is quick, the jumps too.
tips:
  - An extra item for the frame saves nearly all special cases at the ends.
  - Draw three boxes with arrows before you write the lines for deleting. Then change the arrows one after another.
  - Real editors use smarter ways, for example a gap at the cursor, but the idea of working only near the cursor is the same.
twists:
  - change: There is a key that takes back the last key.
    then: Save for each key what it changed. A deleted letter still knows its neighbours, so it can go back into the ring.
  - change: The cursor can jump to letter number k.
    then: Neighbours are not enough. Use blocks of letters or a tree that counts them.
  - change: You can mark a part and move it to another place.
    then: In the ring, you only change the notes at both ends of the part and at the new place.
practice:
  name: Design a Text Editor
  url: https://leetcode.com/problems/design-a-text-editor/
bug:
  hints:
    - In the samples, the cursor does not come back over the place where a letter was deleted.
    - Type "abc", delete the b, go to the right and then to the left again. Where is the cursor now?
  broken: 'before[after[cursor]] = cursor'
  fixed: 'before[after[cursor]] = before[cursor]'
  why: After deleting, the letter on the right still thinks that the deleted letter is before it. When the cursor goes back over it, it stands on a letter that is no longer there.
---
You practise typing with your eyes closed. The keyboard has only these keys.

- A letter from `a` to `z` appears at the cursor, and the cursor is behind it afterwards.
- `<` moves the cursor one letter to the left, and `>` one letter to the right.
- `-` deletes the letter to the left of the cursor.
- `[` jumps to the front of the text, and `]` jumps to its end.

If a key cannot do anything, for example `-` at the front, nothing happens.

The screen is empty at the start. You type a line, and then you open your eyes. What do you see?

## Input

One line with all keys in the order in which you hit them.

## Output

Print the text, with a `|` at the place of the cursor.

## Limits

- you hit from `1` to `200,000` keys
