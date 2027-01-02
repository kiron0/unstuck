---
title: Beads on a string you turn around
level: easy
topic: queues
added: 2027-01-02T21:20:00+06:00
summary: Add and take beads at both ends, and turn the whole string around. What does it look like at the end?
time: 1
memory: 256
samples: 2
notes:
  - The string "sea" becomes "seat", then "eseat", then "eat", and after the turn it is "tae".
  - After two turns, everything is as before. So the second bead goes away on the right, and then the first one too. Nothing is left.
hints:
  - Adding and taking at the ends is quick. Which action is slow if you really do it?
  - After one turn, the left end is the old right end. So what do you have to change if you do not move any bead?
  - A single yes or no is enough to remember the turns. How does it change the meaning of "left" in the next actions?
quiz:
  options: [stacks, strings, linked-lists]
  tell: >-
    Everything happens at the two ends of a row, and nobody asks for the middle.
thinking:
  limits: >-
    There are up to 200,000 beads and 200,000 actions. Really turning the string each time would take up to 40,000,000,000 steps.
  slow: >-
    Keep the string as a text. Build a new text for each action.
  pattern: >-
    If an action changes everything in the same simple way, do not do it. Only remember that it happened.
  build: >-
    Keep the beads in a row with free space on both sides, and remember where the first bead is and where the row ends. Also keep one mark that says if the string is turned. A turn only changes this mark. For the other actions, find out which real end is meant. If the string is not turned, left is the front. If it is turned, left is the back. At the end, read the row from the back to the front if the mark is set.
  corners: >-
    Taking a bead from an empty string does nothing. The string can become empty and get new beads later. Two turns cancel each other.
complexity:
  time: O(n + q)
  space: O(n + q)
  why: Each action changes one end or one mark. Only the output at the end looks at all beads.
method:
  name: Remember the turn
  spot:
    - Changes only at the two ends
    - An action that turns or changes everything
    - The result is asked late or rarely
  steps:
    - Use a row that is open at both ends.
    - Keep a mark for the turn.
    - Translate left and right with the mark.
    - Read in the right direction at the end.
  why: >-
    After each action, one thing stays true. If the mark is not set, the real string is the row from front to back, and if it is set, it is the row from back to front. At the beginning, this is clear. A turn changes the direction of reading, and this is exactly what changing the mark does. If a bead comes to the left of a turned string, it must be read first. In a turned row, the back is read first, so the bead belongs at the back. In the same way, you can check the other three cases. So at the end, reading in the direction of the mark gives the real string, although no bead was ever moved.
ways:
  - name: Build a new text each time
    time: O(q × (n + q))
    note: Good for testing.
  - name: Two-ended queue and a mark
    time: O(n + q)
    note: Most languages have such a queue, and a large list with two places works as well.
  - name: Two stacks
    time: O(n + q)
    note: One for each end. A turn swaps their names. If one is empty while taking, move half of the other one over.
tips:
  - Before you do an expensive action, ask if it is enough to write it down.
  - Translate the words of the story at one single place in your code.
  - A list that grows in front can begin in the middle of a large one.
twists:
  - change: You also have to print the bead at place i in between.
    then: Count from the front or from the back, depending on the mark. This is still one step.
  - change: Each bead changes between small and capital letter with each turn.
    then: Keep a count of the turns, and store with each bead how many there were when it came.
  - change: You can turn only a part of the string.
    then: One mark is not enough anymore. You need a tree of parts, each with its own mark.
practice:
  name: String Formation
  url: https://atcoder.jp/contests/abc158/tasks/abc158_d
bug:
  hints:
    - In the samples, no bead is added or taken while the string is turned.
    - Begin with "ab", turn it and add "c" on the left. What do you see now?
  broken: 'const atFront = side === "left"'
  fixed: 'const atFront = (side === "left") !== turned'
  why: After a turn, the left end of the string is the back of the row. The broken line always uses the front for the left side.
---
On a string, there are `n` beads in a row, and each bead has a letter. You do `q` actions, one after the other:

- `add left x` puts a bead with the letter `x` on the left end
- `add right x` puts a bead with the letter `x` on the right end
- `take left` takes away the bead on the left end
- `take right` takes away the bead on the right end
- `turn` turns the whole string around, so that the last bead is now the first one

Left and right always mean what you see at this moment. If there are no beads, taking one does nothing.

What can you read from left to right at the end?

## Input

The first line has the letters of the `n` beads. The second line has `q`. Then `q` lines follow with one action each.

All letters are small letters from `a` to `z`.

## Output

Print the letters from left to right. If there are no beads, print `empty`.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ q ≤ 200,000`
