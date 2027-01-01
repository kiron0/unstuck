---
title: Cut the ring of flags
level: medium
topic: two-pointers
added: 2027-01-02T00:16:00+06:00
summary: Cut a ring of red and blue flags open, so that they alternate in the row. How few flags must be painted?
time: 1
memory: 256
samples: 2
notes:
  - Cut between the first two flags. Then the row is "rbrbr", and nothing must be painted.
  - Cut between the last two flags. Then the row is "rbbbr", and only the middle flag must be painted red.
hints:
  - Forget the ring for a moment. How many flags must be painted if the row is fixed? There are only two goals.
  - If you move the cut by one flag, the first flag goes to the end of the row. What changes for the other flags?
  - Write the ring twice in a row. Then each cut is a window with n flags. Compare everything with one long pattern that alternates, and count the differences in the window. What about the second goal?
quiz:
  options: [greedy, dynamic-programming, strings]
  tell: >-
    Each cut of a ring is a window with a fixed length in the doubled row. The count changes only at the two ends when the window moves.
thinking:
  limits: >-
    There are up to 500,000 flags and just as many cuts. Counting again for each cut takes far too long. Each move of the cut must take only a few steps.
  slow: >-
    Try each cut. For each one, compare the row with both goals, and count the differences.
  pattern: >-
    The rows for two cuts next to each other share all flags but one. With the doubled row, this is a window that moves.
  build: >-
    Compare the ring with the pattern "rbrb..." from the first flag on, and count the differences. Now move the cut flag by flag. The flag that goes to the end gets the place n places later. If n is even, the pattern has the same colour there, and nothing changes. If n is odd, the colour is the other one, so a difference comes or goes. For each cut, the other goal has n minus this number of differences. Keep the smaller one.
  corners: >-
    With an even number of flags, the cut does not matter at all. With an odd number, two neighbours in the ring may have the same colour, if the cut is between them. A single flag never has to be painted.
complexity:
  time: O(n)
  space: O(1)
  why: One pass counts the differences, and a second pass moves the cut.
method:
  name: A ring is a doubled row with a window
  spot:
    - Things stand in a ring
    - The start can be chosen freely
    - A count is needed for each start
  steps:
    - Write the ring twice in a row.
    - Count for the first window.
    - Move the window and correct both ends.
    - Keep the best count.
  why: >-
    Each cut gives a row that is a window of length n in the doubled row. A row that alternates follows one of two patterns, and they are opposite at every place. In the doubled row, one long pattern gives one of the two goals for each window, and its opposite gives the other goal. So if the window has x differences to the long pattern, it has n - x differences to the opposite one. When the window moves, one flag leaves it at the left and the same flag comes in at the right, n places later. All flags in between keep their place in the long pattern, so their differences stay the same. So the count is right for each cut, and the smallest one is the answer.
ways:
  - name: Count again for each cut
    time: O(n²)
    note: Simple, and good for testing.
  - name: Doubled row with a window
    time: O(n)
    note: Write the ring twice, and really move a window over it. This needs more memory, but there is no special case for even and odd.
  - name: Turn one flag at a time
    time: O(n)
    note: Only the flag at the cut changes, and only if n is odd.
tips:
  - For a ring with a free start, think of the row written twice.
  - If there are exactly two opposite goals, count for one of them. The other count is the rest.
  - Look at even and odd lengths on their own. Small examples of both kinds find many mistakes.
twists:
  - change: The flags must alternate in the closed ring, without a cut.
    then: This is only possible if n is even. Then the smaller one of the two counts is the answer.
  - change: There are three colours, and the pattern is red, blue, green again and again.
    then: There are three goals. Count the differences for all three, and move the window in the same way.
  - change: Painting a flag red costs more than painting it blue.
    then: Keep the cost for both goals, since one is no longer the rest of the other.
practice:
  name: Minimum Number of Flips to Make the Binary String Alternating
  url: https://leetcode.com/problems/minimum-number-of-flips-to-make-the-binary-string-alternating/
bug:
  hints:
    - In the samples, the number of flags is odd.
    - Try the ring "rrbb". Does the colour of the pattern change when a flag moves by 4 places?
  broken: 'if (flag !== colour(i)) paint -= 1; else paint += 1'
  fixed: 'if (n % 2 === 1) paint += flag === colour(i) ? 1 : -1'
  why: If the number of flags is even, the pattern has the same colour n places later. Then moving the cut changes nothing, but the broken line still changes the count.
---
A rope forms a ring with `n` flags on it. Each flag is red or blue. You cut the rope open at one place between two flags and hang it up as a row. The order of the flags stays the same.

In the row, the colours must alternate. So no two neighbours may have the same colour. For this, you can paint flags in the other colour.

You can choose the place for the cut. How many flags must be painted at least?

## Input

The first line has the flags in the order of the ring, as one word with the letters `r` and `b`. After the last flag comes the first one again.

## Output

Print the smallest number of flags that must be painted.

## Limits

- the ring has from `1` to `500,000` flags
