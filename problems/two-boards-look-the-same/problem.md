---
title: Two boards look the same
level: medium
topic: bits
added: 2026-12-31T06:20:00+06:00
summary: Two people press the buttons left and right of a cut, each on their own board. How often do both boards look the same?
time: 2
memory: 256
samples: 2
notes:
  - Take the buttons 1, 2, 3. The number 1 is the same as 2 and 3 together, and 1 and 2 together are the same as 3. So this part can be cut in two places.
  - There is no part in which both sides look the same.
hints:
  - A lamp is on if it was switched an odd number of times. Which operation on numbers does exactly this for all lamps at once?
  - Suppose the left side and the right side give the same picture. What do you get if you press all buttons of both sides on one board?
  - All lamps are off then. And the other way round, if a whole part gives a dark board, you can cut it anywhere. So find all parts that give 0, and count the length minus 1 for each.
quiz:
  options: [hashing, two-pointers, number-theory]
  tell: >-
    Pressing twice cancels out, for each lamp on its own. This is how XOR works, and it can be undone.
thinking:
  limits: >-
    There are up to 200,000 buttons, so about 20,000,000,000 parts, and each can have many cuts. You can only go through the row once or twice.
  slow: >-
    Go through all parts, and press the buttons one after another. If the board is dark, add the number of cuts. This is fine for about 5,000 buttons.
  pattern: >-
    Two equal pictures cancel each other out. So the place of the cut does not matter, and only the whole part has to be dark. A part is dark exactly if the board looks the same before and after it.
  build: >-
    Press all buttons from left to right on one board, and look at the picture after each one. If the same picture was there at an earlier place i and is there now at place j, the part between them has j - i buttons and j - i - 1 cuts. For each picture, store how often it was there and the sum of its places. Then all earlier places together give count × j - sum - count.
  corners: >-
    The dark board at the very beginning also counts as an earlier place, with the number 0. A button can have the number 0 and switch nothing, but a part with one button has no cut. The answer can be larger than 1,000,000,000,000,000, so use 64 bits.
complexity:
  time: O(n)
  space: O(n)
  why: There is one look into the map for each button.
method:
  name: XOR from the beginning, same value twice
  spot:
    - Two neighbouring parts have the same XOR
    - Parts with the XOR 0
    - All of them must be counted
  steps:
    - Turn equal sides into a whole part with 0.
    - Compute the XOR from the beginning.
    - Look for equal values at two places.
    - Add up what each pair is worth.
  why: >-
    If both sides have the same XOR x, the whole part has x XOR x, which is 0. If the whole part has 0 and the left side has x, the right side must have x too, because only x cancels x. So each dark part with d buttons gives exactly d - 1 good cuts. The XOR of a part from place i to place j is the value after j XOR the value after i. It is 0 exactly if both are equal. The sum over all earlier places i of j - i - 1 can be split into a count and a sum, so no single pair has to be visited.
ways:
  - name: All parts and all cuts
    time: O(n³)
    note: Follows the story directly. Good for testing.
  - name: All parts, length minus 1 if dark
    time: O(n²)
    note: Uses the main idea, but still visits each part.
  - name: Map with counts and sums
    time: O(n)
    note: One walk over the row.
tips:
  - XOR behaves like plus and minus at the same time. Everything you know about sums from the beginning works here too.
  - If you have to add up differences over many pairs, store the count and the sum of the earlier values.
  - Always put the empty beginning into the map before you start.
twists:
  - change: Both sides must give a certain picture k when they are combined.
    then: Look for the earlier value that is the current one XOR k.
  - change: You want the longest dark part.
    then: Store only the first place for each picture.
  - change: The row must be cut into three sides with equal pictures.
    then: Now the whole part has the same picture as each side. Look at the values at the three borders and compare them.
practice:
  name: Count Triplets That Can Form Two Arrays of Equal XOR
  url: https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/
bug:
  hints:
    - In the samples, no dark part begins at the first button.
    - What did the board look like before anyone pressed a button?
  broken: 'const seen = new Map<number, { count: number; sum: number }>()'
  fixed: 'const seen = new Map([[0, { count: 1, sum: 0 }]])'
  why: The broken line starts with an empty map. So it does not know that the board was dark at place 0, and all dark parts that begin at the first button are missing.
---
There are `n` buttons in a row and two boards with 30 lamps each. Every button belongs to a number. Write this number in binary, and each digit 1 stands for a lamp. When you press the button, exactly these lamps change. Lamps that are off go on, and lamps that are on go off.

You choose a part of the row with at least two buttons, and cut it somewhere into a left side and a right side. Each side has at least one button. Both boards are dark at first. You press all buttons of the left side for the first board, and a friend presses all buttons of the right side for the second board.

In how many ways can you choose the part and the cut so that both boards look the same at the end?

## Input

The first line has `n`. The second line has the `n` numbers of the buttons.

## Output

Print the number of ways.

## Limits

- `1 ≤ n ≤ 200,000`
- each number is from `0` to `1,000,000,000`
