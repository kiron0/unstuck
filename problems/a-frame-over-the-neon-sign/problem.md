---
title: A frame over the neon sign
level: medium
topic: strings
added: 2026-12-31T11:20:00+06:00
summary: How many parts of a stretch of letters read the same from both ends? Many visitors ask about different stretches.
time: 2
memory: 256
samples: 2
notes:
  - In "level", there are 5 single letters, and also "eve" and "level". In "lev", there are only the 3 single letters.
  - Only the single letters count here.
hints:
  - Before you think about the questions, find all parts that read the same from both ends. How can you tell quickly if a part is such a mirror?
  - A part is a mirror if its first and last letter are equal, and the part between them is a mirror too. So go from short parts to long ones. Now, how do you count those inside a frame?
  - A mirror inside the frame from a to b either begins at a or later. If it begins later, it is already counted in the frame from a + 1 to b. So add those that begin at a and end at b or before.
quiz:
  options: [dynamic-programming, two-pointers, prefix-sums]
  tell: >-
    The question is about parts of a text that read the same from both ends. Each of them grows from a shorter one in its middle.
thinking:
  limits: >-
    The sign has up to 2,000 letters, so there are about 2,000,000 different frames. That is few enough to compute the answer for every frame once. With 100,000 questions, you cannot start from the beginning each time.
  slow: >-
    For each question, try all parts inside the frame, and compare each one with its reverse. This takes about n × n × n steps for one question.
  pattern: >-
    A frame differs from a slightly smaller one by only a few parts. So its answer is the answer of the smaller frame plus these few. The same is true for the mirrors themselves, which grow from the inside.
  build: >-
    Go through the starts a from the last letter to the first one. For each a, go through the ends b from a to the right. The part from a to b is a mirror if both letters are equal, and the inner part is a mirror or has at most one letter. Keep a counter of the mirrors that begin at a, and add it to the answer for the frame from a + 1 to b. Store the result. Each question is then one look into the table.
  corners: >-
    A single letter is a mirror. Two equal letters are a mirror too, and there is nothing between them, so this case needs care. Equal parts at different places count separately. The largest answer is about 2,000,000, when all letters are equal.
complexity:
  time: O(n² + q)
  space: O(n²)
  why: Each frame is computed once from a smaller one, and each question is one look into the table.
method:
  name: Table over all stretches, from the back
  spot:
    - Many questions about stretches of a short text
    - A property that grows from the inside
    - The number of stretches is small enough
  steps:
    - Mark which stretches have the property.
    - Go through the starts from right to left.
    - Count those that begin at this start.
    - Add the answer of the frame without this start.
  why: >-
    Take the frame from a to b. Every mirror in it begins at a or after a. Those that begin after a are exactly the mirrors in the frame from a + 1 to b, and this number is already in the table, because the starts go from right to left. Those that begin at a and end at b or before are exactly what the counter holds. Nothing is counted twice and nothing is missing. The test for a mirror uses only the part from a + 1 to b - 1, which is ready too.
ways:
  - name: Test all parts for each question
    time: O(q × n³)
    note: Only for very short signs. Good for testing.
  - name: Table with adding and subtracting
    time: O(n² + q)
    note: Take the frames without the first and without the last letter, subtract the part that both share, and add 1 if the whole frame is a mirror.
  - name: Table with a counter for each start
    time: O(n² + q)
    note: Only one earlier frame is needed, and nothing is subtracted.
tips:
  - When you see many questions about a short text, count the possible questions first. Perhaps you can answer all of them before anyone asks.
  - For stretches, walk with the start from right to left and with the end from left to right. Then all inner stretches are ready when you need them.
  - Growing from each middle finds all mirrors without a table. Use it when nobody asks about frames.
twists:
  - change: The sign has 100,000 letters.
    then: The table is too large. Find the longest mirror for each middle in linear time, and answer the questions with sums over ranges.
  - change: Count each different part only once.
    then: This is much harder for frames. For the whole text, a palindrome tree does it.
  - change: Letters of the sign can change between the questions.
    then: Compare parts by numbers from a rolling hash, which is kept in a tree.
practice:
  name: Queries for Number of Palindromes
  url: https://codeforces.com/problemset/problem/245/H
bug:
  hints:
    - In the samples, no letter stands next to an equal one.
    - Is "aa" a mirror? And what does the table say about the part between the two letters?
  broken: 'if (text[a] === text[b] && (a === b || same[(a + 1) * n + b - 1])) {'
  fixed: 'if (text[a] === text[b] && (b - a < 2 || same[(a + 1) * n + b - 1])) {'
  why: Between two neighbours there is nothing, and the table has no mark for an empty part. The broken line therefore rejects pairs like "aa", and with them all longer mirrors with such a pair in the middle.
---
An old cinema has a neon sign with `n` letters in one row. On the other side of the street, visitors hold up empty picture frames. Through a frame, someone sees only the letters from place `a` to place `b`.

A mirror is a part of neighbouring letters that reads the same from both ends, like `eve`, `noon` or just `x`. Each visitor wants to know how many mirrors are completely inside the frame. Two mirrors at different places count as two, even if their letters are the same.

## Input

The first line has `n` and `q`, the number of visitors. The second line has the `n` letters of the sign. Each of the next `q` lines has the numbers `a` and `b` of one frame.

## Output

For each visitor, print the number of mirrors inside the frame on its own line.

## Limits

- `1 ≤ n ≤ 2,000`
- `1 ≤ q ≤ 100,000`
- the sign has only small letters from `a` to `z`
- `1 ≤ a ≤ b ≤ n`
