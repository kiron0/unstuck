---
title: Cut the garland
level: hard
topic: dynamic-programming
added: 2026-12-30T11:20:00+06:00
summary: Cut a paper garland of letters so that each piece reads the same from both ends. How few cuts are enough?
time: 2
memory: 256
samples: 2
notes:
  - The garland does not read the same from both ends, so one cut is needed. You can cut it into ababa and b, into aba and bab, or into a and babab.
  - No two letters are equal, so each letter must be a piece of its own. That needs two cuts, and there is only one way.
hints:
  - Look at the last piece of the best solution. What do you know about the rest of the garland in front of it?
  - The rest must be cut in the best way too. So find the fewest pieces for each beginning of the garland, from short to long. Now you need to know quickly which pieces read the same from both ends.
  - Each such piece has a middle, which is a letter or a gap between two letters. Start at each middle and grow to both sides as long as the letters are equal. Each step gives you one more good piece, and you can use it at once.
quiz:
  options: [heaps, union-find, network-flow]
  tell: >-
    The best way for the whole garland contains the best way for a beginning of it. There are only n beginnings, so a table with one entry for each of them is enough.
thinking:
  limits: >-
    With 3,000 letters, there are about 4.5 million pieces. You can look at each of them once, but you cannot read each piece letter by letter.
  slow: >-
    Try all places for cuts. Each of the n - 1 gaps can be cut or not, so there are 2 to the power of n - 1 ways.
  pattern: >-
    For each beginning, keep the fewest pieces and the number of ways. The last piece decides which shorter beginning you build on.
  build: >-
    Let least[i] be the fewest pieces for the first i letters, and ways[i] the number of ways to do it. Go through the middles from left to right. For each one, grow a piece from left to right. Its cost is least[left] + 1. If this is better than what you know for its end, take it over together with the ways. If it is equal, add the ways. When you come to a middle, all beginnings that end before it are already final.
  corners: >-
    Pieces can have an even length, so gaps between letters are middles too. If the whole garland reads the same from both ends, no cut is needed. The number of ways can be huge, so keep only its remainder.
complexity:
  time: O(n²)
  space: O(n)
  why: There are 2n - 1 middles, and from each of them a piece can grow at most n / 2 times. Only two lists of length n are kept.
method:
  name: Best beginning plus last piece
  spot:
    - Something in a row is cut into pieces
    - Each piece must follow a rule
    - The fewest pieces or the number of ways is asked
  steps:
    - Say what the answer for a beginning means.
    - Go through all allowed last pieces.
    - Add one piece to the answer in front of it.
    - Count the ways for equal answers.
  why: >-
    In the best way for the first i letters, take away the last piece. What is left must be a best way for a shorter beginning, because a better one would also make the whole way better. So trying every allowed last piece finds the least number. Two ways with different last pieces are different, so their numbers can be added. The order is right as well. A piece never starts after its middle, and every piece that ends in front of a middle has an earlier middle.
ways:
  - name: Try all cuts
    time: O(2^n)
    note: Only good for about 20 letters.
  - name: Table of all good pieces
    time: O(n²)
    note: First note for each piece whether it reads the same from both ends, using the piece inside it. It is easy, but needs n × n places in memory.
  - name: Grow from each middle
    time: O(n²)
    note: Finds the same pieces without a table, and often much faster, because most middles stop early.
tips:
  - Count pieces while you work and turn them into cuts at the end. Then an empty beginning simply has 0 pieces.
  - A piece is good exactly if its first and last letter are equal and the part between them is good. All fast ways use this.
  - Test with a word that has only equal letters. It has the most good pieces, and the answer is 0 cuts in one way.
twists:
  - change: Each piece must have at least two letters.
    then: Skip the pieces with one letter. Some garlands then have no answer, so mark beginnings that cannot be reached.
  - change: You want the number of all ways to cut, not only the shortest.
    then: Add up ways[left] for every good piece and forget the least number.
  - change: Each cut has its own price.
    then: Add the price of the gap in front of the piece and not 1.
practice:
  name: Palindrome Partitioning II
  url: https://leetcode.com/problems/palindrome-partitioning-ii/
bug:
  hints:
    - In the samples, no piece with an even length reads the same from both ends.
    - Look at the garland abba. Where is its middle?
  broken: 'for (const width of [0]) {'
  fixed: 'for (const width of [0, 1]) {'
  why: The broken line uses only letters as middles. Pieces with an even length have a gap as their middle, and they are never found.
---
You have a long paper garland for a party. It has `n` letters in a row. Now you want to cut it into pieces, because each window should get one. A piece looks good only if it reads the same from the left and from the right, since people see it from both sides of the glass. A single letter is always fine.

You want to cut as little as possible. How many cuts do you need? And in how many different ways can you do it with that few cuts?

## Input

One line with the letters of the garland.

## Output

Print the smallest number of cuts. Then print the number of ways to choose the places for these cuts, modulo `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 3,000`
- all letters are small, from `a` to `z`
