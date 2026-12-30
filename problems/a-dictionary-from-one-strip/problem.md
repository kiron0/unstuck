---
title: A dictionary from one strip
level: hard
topic: strings
added: 2026-12-31T04:20:00+06:00
summary: Cut any piece out of a strip with letters, and list all different pieces like in a dictionary. Which one is at place k?
time: 2
memory: 512
samples: 2
notes:
  - The list begins with e, en, ent, n.
  - The list has only a, ab and b.
hints:
  - Every piece is the beginning of some rest of the strip. A rest starts anywhere and goes to the end. How does it help to sort these rests?
  - In sorted order, a rest first brings the pieces that begin it, from short to long. Some of them were already there with the rest before. Which ones?
  - Exactly those that both rests have in common at the beginning. So each rest brings its length minus this common part. Go through the sorted rests and subtract from k until you find the right one.
quiz:
  options: [tries, hashing, binary-search]
  tell: >-
    You need all parts of one text in alphabetical order. The sorted list of all its rests holds this order in little space.
thinking:
  limits: >-
    With 100,000 letters, there can be about 5,000,000,000 pieces. You can neither write them down nor put them into a tree of letters. So you must count many pieces at once.
  slow: >-
    Collect all pieces in a set, sort them, and take the one at place k. This is fine for about 200 letters.
  pattern: >-
    Pieces that begin at the same place are all beginnings of the same rest. So 100,000 rests stand for all pieces, and sorting the rests puts whole blocks of pieces into order.
  build: >-
    Sort the rests by doubling. First, sort them by one letter. If you know the order by the first h letters, the order by 2 × h letters follows from two numbers, the rank of the rest itself and the rank of the rest h places later. Repeat this until all ranks are different. Then compute for each rest how many letters it shares with the one before it in the sorted list. If you go through the rests from left to right in the strip, this number drops by at most 1 each time, so all of them together are fast. At last, walk along the sorted list and subtract the new pieces of each rest from k.
  corners: >-
    If the strip has fewer than k different pieces, print a minus sign. A strip with only one kind of letter needs all rounds of doubling. The number of pieces does not fit into 32 bits.
complexity:
  time: O(n log² n)
  space: O(n)
  why: There are at most about 17 rounds of doubling, and each one sorts n numbers. Everything else is one walk.
method:
  name: Sorted rests with shared beginnings (suffix array)
  spot:
    - All parts of one long text
    - Alphabetical order or counting without repeats
    - Too many parts to list them
  steps:
    - Sort all rests by doubling the compared length.
    - Compute the shared beginning of neighbours.
    - Each rest brings its length minus the shared part.
    - Walk along until place k is reached.
  why: >-
    Take a piece and look at all rests that begin with it. In the sorted list, they stand next to each other. At the first of them, the piece is new, because the rest before does not begin with it. At all others, the rest before begins with it too, so the shared part is at least as long as the piece, and it is not counted again. So each piece is counted exactly once. The order is right as well. New pieces of one rest go from short to long, and each of them is longer than the shared part. So it comes after everything from the earlier rests, and before everything from the later ones.
ways:
  - name: Set of all pieces
    time: O(n³ log n)
    note: Good for testing with short strips.
  - name: Suffix automaton
    time: O(n)
    note: Count for each state how many pieces follow, and then choose the letters one by one. Fast, but harder to explain.
  - name: Sorted rests with shared beginnings
    time: O(n log² n)
    note: Only sorting and one simple walk. It also answers many other questions.
tips:
  - Two ranks and a place fit into one number if n is at most 100,000. Then a plain sort of numbers does each round.
  - The sum of all lengths minus the sum of all shared parts is the number of different pieces.
  - Print the sorted rests of a short word like banana once, with the shared parts next to them. Most uses can be read off this picture.
twists:
  - change: Equal pieces count as often as they appear.
    then: Now a piece comes once for each rest that begins with it. Choose the letters one by one, and count the pieces in the block of matching rests.
  - change: There are many questions about k for the same strip.
    then: Store the running total of new pieces for each rest, and find the right one by halving.
  - change: Which piece appears at least twice and is as long as possible?
    then: Take the largest shared part of two neighbours.
practice:
  name: Substring Order I
  url: https://cses.fi/problemset/task/2108
bug:
  hints:
    - In the samples, no counted rest shares a beginning with the one before it.
    - Write down the sorted rests of aba. Which piece belongs to two of them?
  broken: 'const fresh = n - rest'
  fixed: 'const fresh = n - rest - shared[i]'
  why: The broken line counts all beginnings of each rest. Those that it shares with the rest before are already in the list, so they are counted twice and the place k comes too early.
---
You have a long paper strip with letters on it. You can cut out a piece from any place to any other place. A piece is a row of at least one letter from the strip, without gaps.

Imagine that you write down all different pieces that are possible. Pieces with the same letters count only once. Then you sort them like in a dictionary. If one piece is the beginning of another one, the shorter one comes first.

Which piece is at place `k`?

## Input

The first line has the strip as one word with small letters from `a` to `z`. The second line has `k`.

## Output

Print the piece at place `k`. If there are fewer than `k` different pieces, print `-`.

## Limits

- the strip has from `1` to `100,000` letters
- `1 ≤ k ≤ 10,000,000,000`
