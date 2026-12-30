---
title: Urgent letters first
level: medium
topic: queues
added: 2026-12-30T21:30:00+06:00
summary: A clerk takes the front letter. If a more urgent one waits, it goes to the back. In which order are the letters done?
time: 1
memory: 256
samples: 2
notes:
  - The letters 1 and 2 go to the back, because letter 3 is more urgent. After letter 3, letter 4 is at the front and is the most urgent one now. Then 1 and 2 follow.
  - Both letters are equally urgent, so nobody goes to the back.
hints:
  - Play it with four letters. When a letter goes to the back, does the order of the letters in the circle really change?
  - Imagine the letters in a ring with a finger that moves around. A letter that goes to the back just gets skipped. The finger only stops at letters with the highest urgency that is left.
  - Handle one urgency after another, from high to low. All letters of one level are done in one round, beginning with the first one after the last finished letter.
quiz:
  options: [stacks, union-find, dynamic-programming]
  tell: >-
    Items leave at the front and may come back at the end. The process is a line that goes round and round, and you only have to find out what a round does.
thinking:
  limits: >-
    There are up to 200,000 letters. If each one is less urgent than the next, almost the whole line goes to the back for each finished letter. That makes about 20,000,000,000 moves.
  slow: >-
    Do exactly what the clerk does, with a real line. To know the highest urgency that is left, sort all of them once. This is fine for a few thousand letters.
  pattern: >-
    Moving to the back changes nothing in the ring. So the long walks over letters that are not urgent enough can be jumped over.
  build: >-
    Collect the places of the letters for each urgency, and go from the highest one to the lowest one. Remember the place of the last finished letter. In the list of one level, find the first place after it. Take all letters from there to the end of the list, and then those from the start of the list. The last one of them is the new last finished letter.
  corners: >-
    If no letter of a level stands behind the last finished one, the round begins at the start of the list. All letters can be equally urgent, and then the order does not change. The urgencies can be large numbers with gaps.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting by urgency takes the most time. After that, each letter is looked at a fixed number of times.
method:
  name: A ring and one round for each level
  spot:
    - Items go from the front to the back again
    - The order in the ring never changes
    - Only the best remaining items are taken
  steps:
    - See the line as a ring with a finger.
    - Sort the items by their level.
    - For each level, begin after the last finished item.
    - Go once around and take all items of this level.
  why: >-
    While the clerk works, the line is always the ring of open letters, cut open at the finger. Taking the front letter to the back moves the finger by one place and changes nothing else. As long as a letter with the highest level is left, only such letters are finished. So the finger goes around once, finishes all letters of this level in the order in which it meets them, and stops at the last one. From there, the same happens with the next level. The rounds together give exactly the order of the clerk.
ways:
  - name: Play the clerk
    time: O(n²)
    note: Good for testing and for short lines.
  - name: One round for each level
    time: O(n log n)
    note: Only sorting and lists are needed.
  - name: Tree with the largest value of a range
    time: O(n log n)
    note: Search for the next largest letter after the finger. It also works if new letters arrive.
tips:
  - When a process is slow, ask which of its steps change nothing. Often you can jump over them.
  - A line that goes round is easier to think about as a ring with a moving finger.
  - Write the slow version first. It is only a few lines here, and it finds mistakes in the fast one at once.
twists:
  - change: You only want to know when one certain letter is done.
    then: Count all more urgent letters. Then find where the finger stands and count the letters of the same level before yours.
  - change: A letter becomes more urgent by 1 each time it goes to the back.
    then: The levels change all the time, so whole rounds cannot be jumped over so easily. Look for a pattern in small examples first.
  - change: New letters arrive at the back while the clerk works.
    then: Store the largest urgency for ranges of places in a tree, and search for the next letter from the finger on.
practice:
  name: Printer Queue
  url: https://onlinejudge.org/external/121/12100.pdf
bug:
  hints:
    - In the samples, each level begins with its first letter in the line.
    - The urgencies are 2, 3 and 2. Which letter is at the front after the second one is done?
  broken: 'const start = 0'
  fixed: 'const start = Math.max(0, level.findIndex((place) => place > last))'
  why: The broken line begins each level at the front of the old line. But the clerk goes on behind the last finished letter. Letters that stood before it are at the back of the line now.
---
In an old office, `n` letters lie in one line. Each letter has a number that says how urgent it is. A larger number is more urgent.

A clerk always takes the letter at the front of the line. If any other letter in the line is more urgent, the clerk puts this letter at the back of the line and takes the next one. Otherwise, the letter is done and leaves the line.

This goes on until all letters are done. In which order does the clerk finish them?

## Input

The first line has `n`. The second line has the urgencies of the letters 1 to `n`, from the front of the line to the back.

## Output

Print the numbers of the letters in the order in which they are done.

## Limits

- `1 ≤ n ≤ 200,000`
- each urgency is from `1` to `1,000,000,000`
