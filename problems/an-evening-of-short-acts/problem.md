---
title: An evening of short acts
level: hard
topic: bitmask-dp
added: 2027-01-01T10:23:00+06:00
summary: Count the programmes that fill an evening exactly and never show two acts of the same kind in a row.
time: 3
memory: 256
samples: 2
notes:
  - Only acts 1, 2 and 3 fill 9 minutes. Acts 1 and 3 are of the same kind, so act 2 has to be between them. This leaves 1, 2, 3 and 3, 2, 1.
  - All acts together have only 5 minutes, which is not enough.
hints:
  - Trying all orders is far too much for 15 acts. Two different orders of the same acts can end with the same kind. What is different for the rest of the evening?
  - Nothing is different. So you only need to know which acts are used and the kind of the last one. How many such states are there?
  - There are 2^15 sets and 3 kinds. For each state, store the number of ways. Then add each unused act of another kind. The total time follows from the set.
quiz:
  options: [backtracking, hashing, graphs]
  tell: >-
    There are at most 15 things, each one is used once, and the order matters only through the last one. So use a table over sets.
thinking:
  limits: >-
    15 acts have more than 1,000,000,000,000 orders. But there are only 32,768 sets, and with 3 kinds for the last act, this makes fewer than 100,000 states. Each one tries at most 15 next acts.
  slow: >-
    Put the acts one after another in every possible way, and count each time the evening is full.
  pattern: >-
    What can still follow depends only on the unused acts and on the kind of the last act. All orders with the same set and the same last kind can be counted together in one number.
  build: >-
    Write a set as a number, with one binary digit for each act. Begin with the empty set, which has one way and no last kind. Go through the sets from small to large. For each last kind, take every act that is not in the set and has another kind, and add the number of ways to the new set. If the minutes of a set are exactly t, add its ways of all kinds to the answer.
  corners: >-
    Several sets can have exactly t minutes, and all of them count. Two acts with the same length and the same kind are still different acts. If nothing fits, the answer is 0. Take the remainder after each addition, because the numbers get large.
complexity:
  time: O(2^n × n × 3)
  space: O(2^n × 3)
  why: There is one state for each set and last kind, and each of them tries all acts once.
method:
  name: Set of used things and the kind of the last one
  spot:
    - At most about 20 things, each used once
    - Orders are counted
    - Only the last thing limits the next one
  steps:
    - Write the used things as a number in binary.
    - Store the ways for each set and each last kind.
    - Extend each state by one unused thing that fits.
    - Add up all the sets that meet the goal.
  why: >-
    Every programme is built by adding acts at the end, one after another. So it passes through exactly one row of states, and each state on the way is reached by a shorter programme. The table adds up the ways over all last steps. No programme is counted twice, because its last act and the programme before it are fixed. No programme is missed, because every allowed last step is tried. When an act is added, the set becomes a larger number. So all ways into a set are complete before the set itself is extended.
ways:
  - name: Try all orders
    time: O(n!)
    note: Stop when the time is over. Good for testing.
  - name: Set and last act
    time: O(2^n × n²)
    note: Keep the last act itself and not only its kind. It is correct, but about five times slower here.
  - name: Set and last kind
    time: O(2^n × n × 3)
    note: Keeps only what matters for the next step.
  - name: Count kinds first
    time: O(n³ × t)
    note: Count how many acts of each kind can be chosen for t minutes. Then count the patterns of kinds without equal neighbours, and multiply by the orders inside each kind. This works for 50 acts too.
tips:
  - Ask what the future really needs to know. Here it is the last kind, not the last act.
  - Compute the minutes of a set from a smaller set. Take away its lowest act and add the length of this act.
  - Do not add a time to the states. The set already tells you the time.
twists:
  - change: There are up to 50 acts.
    then: Sets are too many now. Use the last way from the list, which works with counts of each kind.
  - change: The evening may be shorter than t, but should be as full as possible.
    then: Use the same table, and look for the largest time up to t that has at least one way.
  - change: Three acts of the same kind in a row are forbidden, but two are fine.
    then: Keep also whether the last two acts are of the same kind. This doubles the number of states.
practice:
  name: Playlist for Polycarp (easy version)
  url: https://codeforces.com/problemset/problem/1185/G1
bug:
  hints:
    - In the samples, at most one set of acts fills the evening.
    - There are two acts of 5 minutes each, and the evening has 5 minutes. How many programmes are there?
  broken: 'if (minutes[used] === total) programmes = ways % prime'
  fixed: 'if (minutes[used] === total) programmes = (programmes + ways) % prime'
  why: Different sets of acts can have the same total time. The broken line keeps only the ways of the last set that it finds.
---
A village theatre plans an evening of exactly `t` minutes. There are `n` acts to choose from. Each act has a length in minutes and a kind. Kind `1` is music, kind `2` is magic, and kind `3` is comedy.

A programme is a row of some of these acts. There are no breaks between them, and the last act has to end exactly when the evening ends. No act is shown twice. To keep the evening lively, two acts of the same kind may never follow each other directly.

How many different programmes are there? The same acts in another order are a different programme. The number can be large, so print its remainder after division by `1,000,000,007`.

## Input

The first line has `n` and `t`. Each of the next `n` lines has two numbers, the length and the kind of an act.

## Output

Print the number of programmes, as a remainder after division by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 15`
- `1 ≤ t ≤ 225`
- each act has a length from `1` to `15`
- each kind is `1`, `2` or `3`
