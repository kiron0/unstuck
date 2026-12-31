---
title: One stamp for two borders
level: easy
topic: strings
added: 2027-01-01T01:20:00+06:00
summary: Two borders were printed with the same stamp, again and again. How long can the stamp be at most?
time: 2
memory: 256
samples: 2
notes:
  - The first border is abc three times, and the second one is abc twice. No longer stamp works for both.
  - The borders do not even start with the same picture.
hints:
  - If a stamp fits both borders, which lengths can it have? Look at the lengths of the borders.
  - Print the first border and then the second one. Then do it the other way around. What do you notice if both come from the same stamp?
  - If both orders give the same text, there is a common stamp, and its length can be the greatest common divisor of both lengths. If they differ, there is none.
quiz:
  options: [hashing, two-pointers, number-theory]
  tell: >-
    Texts that are made of repeated copies of one piece. Compare the text with a shifted copy of itself, or put two texts together in both orders.
thinking:
  limits: >-
    Each border can have 200,000 pictures. Testing one stamp takes one walk over both borders. The number of divisors is small, but one comparison and one greatest common divisor are even less.
  slow: >-
    Try each length from the longest to the shortest. Check if it divides both lengths, and if both borders are copies of the first piece.
  pattern: >-
    If both borders are copies of the same stamp, then together they are only a longer row of the same stamp. So the order in which you put them together makes no difference. This also works the other way around, and this is the surprising part.
  build: >-
    Join the first border with the second one, and the second one with the first one. If the two results differ, print a minus sign. Otherwise compute the greatest common divisor g of both lengths, and print the first g pictures of the first border.
  corners: >-
    If both borders are equal, the whole border is the stamp. If one of them has only one picture, the stamp can only be this picture. It is not enough that the longer border starts with the shorter one.
complexity:
  time: O(n + m)
  space: O(n + m)
  why: Two joined texts are built and compared once. The greatest common divisor takes only a few steps.
method:
  name: Put them together in both orders
  spot:
    - Two texts made of copies of the same piece
    - The longest such piece is wanted
    - Lengths with a common divisor
  steps:
    - Join the texts in both orders.
    - If the results differ, there is no common piece.
    - Take the greatest common divisor of the lengths.
    - Cut off a piece of this length.
  why: >-
    Suppose that both orders give the same text, and the first border is the longer one. The joined text starts with the first border and also with the second one, so the first border starts with the second one. Take this start away from it. The rest and the second border again give the same text in both orders, because the same start was removed on both sides. This is the algorithm of Euclid, done with texts in place of numbers. It ends with two equal pieces, and their length is the greatest common divisor. Both borders are copies of this piece. No common stamp can be longer, because its length must divide both lengths.
ways:
  - name: Try all lengths
    time: O(d × (n + m))
    note: Only the common divisors of the lengths can work, and there are few of them. Good for testing.
  - name: Euclid with texts
    time: O(n + m)
    note: Take the shorter border away from the start of the longer one until both are equal. If it is not a start, there is no stamp.
  - name: Both orders
    time: O(n + m)
    note: One comparison and one cut.
tips:
  - Test your idea with borders like abab and aba. They start in the same way, but they have no common stamp.
  - If a text is made of copies of a piece, its length is a multiple of the length of the piece. This removes nearly all candidates.
  - Copies of a longer stamp are also copies of a shorter one, if the longer one is made of the shorter one. So the question for the longest one is well defined.
twists:
  - change: You want the shortest stamp and not the longest one.
    then: Find the shortest period of the first border with the prefix function, and check that the second border has the same one.
  - change: You want to know how many different stamps work.
    then: Take the longest stamp, and find its shortest period. Count the divisors of the number of copies.
  - change: There are many borders.
    then: Compute the common stamp of the first two, then the one of the result and the third border, and so on.
practice:
  name: Greatest Common Divisor of Strings
  url: https://leetcode.com/problems/greatest-common-divisor-of-strings/
bug:
  hints:
    - In the samples, the borders either share a stamp or have different beginnings.
    - The borders are abab and aba. The first one starts with the second one. Which stamp could make both of them?
  broken: 'if (!first.startsWith(second) && !second.startsWith(first)) return "-"'
  fixed: 'if (first + second !== second + first) return "-"'
  why: A common beginning is needed, but it is not enough. The rest of the longer border must fit too, and the comparison of both orders checks everything.
---
An artist prints borders on wallpaper. A stamp has some small pictures in a row, and each picture is written as a letter. The artist uses one stamp for the whole border and prints it one or more times, one copy right after the other.

You found two old borders and think that they were made with the same stamp. Nobody knows how long it was.

Find the longest stamp that can print both borders.

## Input

The first line has `n` and `m`, the lengths of the borders. The second line has `n` small letters, the first border. The third line has `m` small letters, the second border.

## Output

Print the longest stamp that can print both borders, or `-` if there is no such stamp.

## Limits

- `1 ≤ n, m ≤ 200,000`
