---
title: The way into the cave
level: easy
topic: stacks
added: 2026-12-31T14:20:00+06:00
summary: An explorer reports each step deeper into a cave and each step back. What is the straight way to this place?
time: 2
memory: 256
samples: 2
notes:
  - The explorer goes to the old.well, comes back, goes to the lake, waits once, and then goes on to the bridge. The well is not on the straight way.
  - After one step in and one step back, the explorer is at the entrance. The next step back does nothing. Then only the step to b is left.
hints:
  - Read the report from left to right. What do you have to know about the way so far when the explorer goes back?
  - Only the last passage that was entered and not left again. After it is gone, you need the one before it, and so on.
  - Keep the passages in a list. A name goes to the end of the list, and two dots remove the last one, if there is one. At the end, the list is the way.
quiz:
  options: [queues, linked-lists, two-pointers]
  tell: >-
    Going back always cancels the newest step that is still there. When the last thing in is the first thing out, you want a stack.
thinking:
  limits: >-
    The report has up to 500,000 characters. If you search for the next step back and cut two pieces out of the text each time, every cut moves the rest of the text. This can take more than 20,000,000,000 steps. One walk over the report is fine.
  slow: >-
    Look for the first step back. Remove it together with the name in front of it, and start again until no step back is left. This works for reports with a few thousand steps.
  pattern: >-
    A step back never needs anything but the last passage on the way. So the way behaves like a pile, where you only add and remove at the top.
  build: >-
    Split the report at the slashes. Skip empty pieces and single dots. For two dots, take the last name off the pile. Every other piece is a name and goes on the pile. In the end, write a slash and then all names with slashes between them.
  corners: >-
    A step back at the entrance does nothing, so taking a name off an empty pile must be harmless. Names can have dots too, so ".well" and "..." are real names. Two slashes in a row give an empty piece. If the pile is empty at the end, the answer is a single slash.
complexity:
  time: O(s)
  space: O(s)
  why: Here s is the length of the report. Each piece goes on the pile at most once and comes off at most once.
method:
  name: Pile of open steps
  spot:
    - A step back cancels the latest step that is left
    - You read from left to right and never look ahead
    - Only what is still open counts at the end
  steps:
    - Split the text into steps.
    - Put each step forward on the pile.
    - Take one off for each step back.
    - Read the pile from bottom to top.
  why: >-
    After each step, the pile holds exactly the passages from the entrance to the explorer, from the outside to the inside. This is true at the start, when the pile is empty. A new name makes the way one passage longer, at the end. A step back leaves the innermost passage, which is the top of the pile. At the entrance there is nothing to leave, and the pile stays empty. So the pile is right after the last step too, and this is the answer.
ways:
  - name: Cut pairs out of the list
    time: O(s²)
    note: Remove a step back and the name in front of it, again and again. Good for testing.
  - name: From the back with a counter
    time: O(s)
    note: Read the report backwards and count the steps back that are not used yet. Each one cancels the next name you meet. No pile is needed, but the answer comes out in reverse.
  - name: Pile of names
    time: O(s)
    note: One walk, and easy to read.
tips:
  - Compare whole pieces, such as piece === "..". Checking only the beginning of a piece finds too much.
  - In many languages, splitting a text at slashes gives empty pieces at the start, at the end and between two slashes. Decide early what they mean.
  - The same pile works for an undo button, for brackets and for the folders on your computer.
twists:
  - change: The report also has a command that brings the explorer back to the entrance at once.
    then: Empty the pile for this command. Each name is still removed at most once.
  - change: You only want to know how deep the explorer is at the end.
    then: A single number is enough. Add 1 for a name, and subtract 1 for a step back, but never go below 0.
  - change: After each step back, the explorer can also repeat the step that was cancelled.
    then: Put cancelled names on a second pile, and take them from there. A new name empties the second pile.
practice:
  name: Simplify Path
  url: https://leetcode.com/problems/simplify-path/
bug:
  hints:
    - In the samples, the names with dots do not start with two dots.
    - A passage can have the name "...". What does the program do with it?
  broken: 'if (step.startsWith("..")) way.pop()'
  fixed: 'if (step === "..") way.pop()'
  why: The broken line treats each piece that starts with two dots as a step back. But "..." is an allowed name of a passage.
---
An explorer walks through a large cave and reports every step by radio. You sit at the entrance and write everything down on one line, with slashes between the steps.

There are three kinds of steps.

- A name such as `lake` means that the explorer went deeper, into the passage with this name.
- Two dots `..` mean that the explorer went back out of the passage. At the entrance, this step does nothing.
- One dot `.` means that the explorer waited.

If there are two or more slashes in a row, or a slash at the start or at the end, there is no extra step at this place.

The names have small letters and dots, but no name is just one dot or two dots, since these have their own meaning.

A second team wants to follow. Tell them the straight way from the entrance to the place where the explorer is now.

## Input

There is one line with the report. It has only small letters, dots and slashes.

## Output

Print the names of the passages on the straight way, from the outside to the inside, with a slash in front of each name. If the explorer is at the entrance, print a single slash.

## Limits

- the report has from `1` to `500,000` characters
