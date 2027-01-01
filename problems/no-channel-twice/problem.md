---
title: No channel twice
level: medium
topic: bits
added: 2027-01-01T14:21:00+06:00
summary: Each radio uses some channels, written as the bits of a number. Find the longest row without a shared channel.
time: 2
memory: 256
samples: 2
notes:
  - The radios 4, 8 and 3 use the channels 2, then 3, then 0 and 1. The radio before them uses channel 1 as well, and so does the one behind them.
  - Both radios use channel 0, so only one of them can be on.
hints:
  - How can you see with a single operation if two radios share a channel?
  - Use AND. It is 0 if they share nothing. Now suppose you know the channels of a whole row of radios. How do you check a new radio against all of them at once?
  - Join the channels of the row with OR. Keep a window that always follows the rule. If the new radio does not fit, take out radios at the left end until it does.
quiz:
  options: [hashing, queues, greedy]
  tell: >-
    Each number stands for a small set, and sets are compared and joined. One number can do this for all members at the same time.
thinking:
  limits: >-
    There are up to 200,000 radios. Trying each start and each end makes 20,000,000,000 rows. But a good row never has more than 30 radios, because there are only 30 channels. So even a simple way with this fact is fast.
  slow: >-
    For each row of radios, compare all pairs in it.
  pattern: >-
    If no channel is used twice, the channels of a row are just put together, and one number with up to 30 bits describes all of them. A radio leaves the row by removing its bits again.
  build: >-
    Keep the start of the window and a number busy with all channels in it. For each new radio, look at busy AND radio. While this is not 0, remove the radio at the start from busy with XOR, and move the start to the right. Then add the new radio with OR. The length of the window is a candidate for the answer.
  corners: >-
    Several radios may have to leave before the new one fits. A single radio always works, so the answer is at least 1. Removing with XOR is only right because no two radios in the window share a bit.
complexity:
  time: O(n)
  space: O(1)
  why: Each radio enters the window once and leaves it at most once, and each step is a single operation on a number.
method:
  name: A window whose content is one number
  spot:
    - Small sets, written as bits
    - No two sets in a row may overlap
    - The longest connected row is asked
  steps:
    - Join all sets in the window with OR.
    - Check a new set with AND.
    - Remove sets from the left until it fits.
    - Add it, and compare the length.
  why: >-
    The window always holds a row in which no channel is used twice. When a new radio comes, it may share a channel with some of them. Every row that ends at the new radio has to begin behind the last such radio. The loop removes radios from the left and stops as soon as nothing is shared, so it stops exactly there. So for each end, the window is the longest good row, and the best of them is the answer. The number busy is right, because the bits of the radios in the window are all different. Then OR adds them like plus, and XOR takes them away like minus.
ways:
  - name: Extend from each start
    time: O(30 × n)
    note: From each start, add radios until one does not fit. This takes at most 31 steps, because each radio needs a channel of its own.
  - name: Last place of each channel
    time: O(30 × n)
    note: Remember where each channel was used last. The row must begin behind the largest of these places.
  - name: Window with one number
    time: O(n)
    note: All channels are checked at once.
tips:
  - AND shows what two sets share, OR joins them, and XOR removes a part that is really inside.
  - Look for a natural limit. Here, 30 channels mean at most 30 radios, and this makes simple ways fast.
  - In TypeScript, put brackets around AND before you compare it. The comparison has a higher rank.
twists:
  - change: Each channel may be used by up to two radios.
    then: One number is not enough any more. Count how many radios use each channel, and move the start while some count is 3.
  - change: The radios do not have to stand next to each other.
    then: This becomes a hard problem of choosing sets. With few channels, a table over all sets of channels works.
  - change: All radios in the row should share at least one channel.
    then: Now the AND of the row must not be 0. It can't be undone when a radio leaves, so use two piles or the last places without each channel.
practice:
  name: Longest Nice Subarray
  url: https://leetcode.com/problems/longest-nice-subarray/
bug:
  hints:
    - In the samples, at most one radio has to leave for each new one.
    - The radios are 1, 2, 4, 4 and 8. Which radios have to leave when the second 4 arrives?
  broken: 'if ((busy & radio) !== 0) busy ^= radios[start++]'
  fixed: 'while ((busy & radio) !== 0) busy ^= radios[start++]'
  why: The radio that shares a channel can be in the middle of the window. Everything up to it has to leave, and not only the first one.
---
In a workshop, `n` radios stand in a row. There are 30 channels with the numbers `0` to `29`. Each radio uses one or more of them.

The channels of a radio are written as one number. If the radio uses channel `c`, the bit with the value `2^c` is set. So a radio with the number `5 = 1 + 4` uses the channels `0` and `2`.

You want to switch on some radios that stand next to each other, with no gap between them. If two of them use the same channel, you hear only noise. So no channel may be used twice.

How many radios can be on at the same time?

## Input

The first line has `n`. The second line has the `n` numbers of the radios.

## Output

Print the largest number of neighbouring radios in which no two share a channel.

## Limits

- `1 ≤ n ≤ 200,000`
- each number is from `1` to `1,000,000,000`
