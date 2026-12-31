---
title: Cut the banner like a mirror
level: hard
topic: strings
added: 2027-01-01T03:24:00+06:00
summary: Cut a text into as many pieces as possible so that the first equals the last, the second the last but one, and so on.
time: 3
memory: 256
samples: 2
notes:
  - The pieces are sun, moon and sun. The word moon in the middle has no partner.
  - Each letter is its own piece, and n o o n is the same from both sides.
hints:
  - The first piece must be equal to the last one. Which lengths could it have? Would you take a short one or a long one?
  - Take the shortest length that works, and cut both pieces off. Then the rest is the same task again. Why can a longer first piece never be better?
  - Let both ends grow letter by letter. Keep a hash of each piece, so that you can compare them in one step. When the hashes agree, compare the letters once, and start with new pieces.
quiz:
  options: [two-pointers, dynamic-programming, greedy]
  tell: >-
    Parts of one text must be equal, and the lengths are not known. Rolling hashes let you compare parts again and again without reading all letters each time.
thinking:
  limits: >-
    The text has up to 200,000 letters. There are about 100,000 lengths for the first piece. Comparing two pieces letter by letter for each length takes up to 2,500,000,000 steps. With hashes, each length takes one step.
  slow: >-
    Try all lengths for the first piece. If both ends are equal, solve the middle with a recursion, and keep the best result.
  pattern: >-
    There is a safe choice here. If the first piece can be short, it should be short. So you never have to try the longer lengths, and one walk from both ends to the middle is enough.
  build: >-
    Start with empty pieces at both ends. In each step, add the next letter at the left and the next letter at the right, and update both hashes. The left hash gets the new letter at its end, and the right hash gets it at its front. If the hashes are equal, compare the letters. If the pieces are really equal, count 2 and start new pieces. When both ends meet, count 1 more if some letters are left.
  corners: >-
    At the end, the middle can be empty, and then nothing is added. A single letter in the middle is a piece too. If no piece fits at all, the whole text is one piece.
complexity:
  time: O(n)
  space: O(n)
  why: Each letter is added to a hash once. The letters are compared only when the hashes agree, and then they are used up.
method:
  name: Shortest equal ends, again and again
  spot:
    - A text is cut in a mirrored way
    - As many pieces as possible
    - Parts of unknown length must be equal
  steps:
    - Let both ends grow at the same time.
    - Compare them with rolling hashes.
    - Cut at the first match.
    - Go on with the middle.
  why: >-
    Let the shortest possible first piece be S, and suppose that some best plan begins with a longer piece L. Then L begins with S, because both are at the start of the text. L also ends with S, because the last piece is equal to L, and the text ends with S. The two copies of S in L cannot overlap, or the shared part would be an even shorter equal end of the text. So L is S, something, S, and this holds for the first and for the last piece. Now cut each L into S, the part between and S, or into S and S if there is nothing between. The new plan is still a mirror and has more pieces. So a plan with a longer first piece is never the best one. The same holds for the middle after each cut.
ways:
  - name: Recursion over all lengths
    time: exponential
    note: Good for testing short texts.
  - name: Compare at each length
    time: O(n²)
    note: The same walk without hashes. Usually it is fast, because most comparisons stop at the first letter, but a text like aaaab is slow.
  - name: Rolling hashes
    time: O(n)
    note: Two numbers that are updated for each letter.
tips:
  - If hashes agree, compare the letters once. The result is then always right, and the extra cost is small.
  - To add a letter at the end, multiply the hash by the base. To add it at the front, multiply the letter by a power of the base.
  - In TypeScript, choose a remainder below about 90,000,000, so that a product of two numbers is still exact.
twists:
  - change: You want the smallest number of pieces, but at least two.
    then: Two pieces are enough if both halves are equal. Otherwise, any equal ends that do not overlap give three pieces.
  - change: The last piece must be the first one read backwards.
    then: Then equal single letters at both ends always fit, and the task is only to walk from both ends while the letters are equal.
  - change: You want to know in how many ways the text can be cut like this.
    then: Now all lengths count. Weave the first half with the backward second half, and count the ways to cut the new text into pieces of even length that read the same from both sides.
practice:
  name: Longest Chunked Palindrome Decomposition
  url: https://leetcode.com/problems/longest-chunked-palindrome-decomposition/
bug:
  hints:
    - In the samples, the middle is either empty or has more than one letter.
    - The text is aba. After the two pieces with a, which letters are left?
  broken: 'if (start < end) pieces++'
  fixed: 'if (start <= end) pieces++'
  why: If start and end are the same place, there is still one letter in the middle. It is a piece of its own and has to be counted.
---
For a festival, a long banner with a text was printed. Now it must be cut into pieces, because they will hang to the left and to the right of a gate.

The pieces hang in the same order as in the text. It should look nice from both sides. So the first piece must have the same text as the last one, the second piece must have the same text as the last but one, and so on. If the number of pieces is odd, the piece in the middle can have any text. The letters inside a piece are not turned around.

Into how many pieces can the banner be cut at most?

## Input

The first line has `n`. The second line has the text with `n` small letters from `a` to `z`.

## Output

Print the largest possible number of pieces.

## Limits

- `1 ≤ n ≤ 200,000`
