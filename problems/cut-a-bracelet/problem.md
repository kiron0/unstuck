---
title: Cut a bracelet
level: easy
topic: strings
added: 2026-12-28T21:37:00+06:00
summary: Count the places on a ring of beads where you can cut out exactly the beads of an order.
time: 2
memory: 256
samples: 2
notes:
  - The pieces are bca from bead 2 and cab from bead 3. The order of the beads inside does not matter.
  - The order needs two red beads, and nowhere are two of them close enough.
hints:
  - The order of the beads does not matter. So what is the only thing you need to know about a piece?
  - The next piece has lost one bead and gained another. How much of your count do you have to repeat?
  - Keep one counter for each colour, the number still missing. Also remember how many colours are wrong. Each step changes two counters, and the piece fits when nothing is wrong.
quiz:
  options: [hashing, two-pointers, prefix-sums]
  tell: >-
    You compare a short text with every place in a long one. Here only the letter counts matter, and neighbouring places share almost all of their letters.
thinking:
  limits: >-
    200,000 beads, and the order can be long too. Counting each piece from scratch can take 10 billion steps. One pass with a few steps for each bead is fine.
  slow: >-
    Take each piece, sort its beads, and compare it with the sorted order. That works, but you sort nearly the same beads again and again.
  pattern: >-
    A window of fixed length slides along. One bead leaves and one enters, and the rest stays. So keep the counts and repair them. To compare all counts at once, also keep the number of colours that are wrong.
  build: >-
    Start with what the order needs, and subtract the first piece. Now each counter says how many beads of a colour are missing, or how many are too many. Whenever a counter leaves zero, one more colour is wrong. Whenever it returns to zero, one less is.
  corners: >-
    It is a ring, so a piece can run past the last bead and go on with the first one. A counter below zero is just as wrong as one above zero. An order as long as the ring fits at every bead or at none.
complexity:
  time: O(n + m)
  space: O(1)
  why: Every step changes two of the 26 counters.
practice:
  name: Find All Anagrams in a String
  url: https://leetcode.com/problems/find-all-anagrams-in-a-string/description/
bug:
  hints:
    - The beads in the samples are written in a line. But what do they look like on the table?
    - Which start beads does the loop skip, and why?
  broken: for (let start = 0; start + order.length <= ring.length; start++) {
  fixed: for (let start = 0; start < ring.length; start++) {
  why: The broken loop stops when a piece would run past the last bead. In a ring there is no last bead, so pieces that contain the join are missed.
---
A jeweller has a closed ring of `n` beads. Each lowercase letter stands for a colour. A customer orders a bracelet with `m` beads and says how many of each colour it needs. The order of the colours does not matter.

The jeweller cuts one piece of `m` neighbouring beads out of the ring. Count the beads at which such a piece can start, when you always read the ring in the same direction. The bead after the last one is the first one.

## Input

The first line has the beads of the ring, read once around. The second line has the beads of the order.

## Output

Print the number of beads at which a fitting piece starts.

## Limits

- `1 ≤ m ≤ n ≤ 200,000`
- Both lines have only lowercase letters
