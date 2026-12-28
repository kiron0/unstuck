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
method:
  name: Repair the window
  spot:
    - You compare one short pattern with every place in a long text
    - The order inside does not matter
    - The window has a fixed length
  steps:
    - Count what the pattern needs for each letter.
    - Subtract the first window. A counter now says what is missing or too much.
    - 'Keep one more number: how many counters are not zero.'
    - Slide by one. One letter leaves, one enters, and only two counters change.
  why: >-
    A piece fits exactly when each counter is zero, because then it has the same letters equally often. Each slide updates the two counters that change and leaves the others alone. So they are always right for the current window, and so is the number of wrong ones.
ways:
  - name: Sort every piece
    time: O(n × m log m)
    note: Only for short orders.
  - name: Count every piece again
    time: O(n × m)
    note: Better, but it still reads each bead `m` times.
  - name: Slide and repair
    time: O(n + m)
    note: Two changes for each step.
tips:
  - Change a counter in one small function that also updates the number of wrong ones. Then you cannot forget it.
  - For a ring, use the remainder `(start + m) % n`. You do not have to copy the text.
  - Test an order as long as the ring, and an order with a single bead.
twists:
  - change: The order of the letters matters
    then: Then you search for a real word. Use the prefix function or a rolling hash.
  - change: The shortest piece that contains the order
    then: The window has no fixed length any more. Grow it on the right, and shrink it on the left while it still has everything.
  - change: The items are large numbers, not letters
    then: Replace the 26 counters with a map. The rest stays the same.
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
