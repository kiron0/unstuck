---
title: Beams in equal pieces
level: hard
topic: segment-trees
added: 2026-12-31T17:23:00+06:00
summary: May you swap at most one beam of a stretch so that the longest common piece length is exactly the wanted one?
time: 3
memory: 256
samples: 2
notes:
  - For pieces of 3, only the beam of 10 is in the way. For pieces of 6, the beams of 9 and 10 are. Then beam 3 becomes 15. For the last two beams and pieces of 5, only the beam of 12 has to go, and for the last three, 9 and 12 are in the way.
  - Three beams of 4 cannot give pieces of 8, because you would have to swap all of them. With only one beam, you can.
hints:
  - Forget the swap for a moment. Which beams can be cut into pieces of length x without a rest, and which ones are in the way?
  - If two beams are in the way, one swap is not enough. If one is in the way, swap it for a beam of length x. And if none is in the way, swap any beam for one of length x. So what do you have to count?
  - You only have to know if there are 0, 1 or more beams that x does not divide. Store the greatest common divisor for each part of a segment tree. If x divides it, nothing in this part is in the way. Otherwise go down, and stop as soon as you see two.
quiz:
  options: [number-theory, fenwick-trees, binary-search]
  tell: >-
    There are changes in between, and questions about stretches with a new x each time. A tree of common divisors shows at once which parts are fine, so you only go down where something is wrong.
thinking:
  limits: >-
    There are up to 100,000 beams and 100,000 lines of work. Looking at each beam of a stretch takes up to 10,000,000,000 steps. About 20 steps down a tree for each question are fine.
  slow: >-
    For each question, go through the stretch and count the beams that x does not divide.
  pattern: >-
    You cannot store counts, because x is different in each question. But a common divisor answers one thing for every x. If x divides it, x divides all beams of this part. If it does not, there is at least one bad beam in there. You never have to count further than two, so only one way down is needed.
  build: >-
    Build a segment tree with the greatest common divisor of each part. For a question, take the few parts that make up the stretch. If x does not divide the divisor of two of them, the answer is no. If all are fine, it is yes. If exactly one is bad, go down from there. If both halves are bad, the answer is no. Otherwise go into the bad half, until you reach a single beam. Then the answer is yes.
  corners: >-
    A stretch in which x divides everything is always a yes, even if the common divisor is larger than x, because you can put in a beam of length x. A stretch with one beam is always a yes too. After a change, compute each upper part again from its two halves, because the old divisor may be too small now.
complexity:
  time: O((n + q) × log n)
  space: O(n)
  why: Each question looks at about two parts on each level and then walks down once. A change repairs one part on each level. The common divisors add only a little, because the numbers get smaller on the way up.
method:
  name: Go down only where something is wrong
  spot:
    - A rule for all items of a stretch, with a few exceptions
    - A summary tells if there is any exception
    - Items change in between
  steps:
    - Store a summary for each part of a tree.
    - Take the parts that make up the stretch.
    - Skip each part that is fine.
    - Go down in bad parts, and stop at one exception too many.
  why: >-
    The answer is yes exactly if at most one beam of the stretch is not a multiple of x. If two of them are not, one stays after the swap, and then x is not a common piece length. If at most one is not, put a beam of length x in its place, or in any place if there is none. Then x divides all beams, and nothing longer than x divides the new one, so x is the longest piece length. In the tree, a part is bad exactly if it holds a beam that is not a multiple of x. Two bad parts that do not overlap mean two such beams. In a bad part, at least one half is bad, so the walk down always finds its way and ends at the only bad beam or at a point with two bad halves.
ways:
  - name: Look at each beam
    time: O(n × q)
    note: Follows the rule word for word. Good for testing.
  - name: Blocks of beams
    time: O(q × √n)
    note: Store the common divisor for each block, and look at single beams only in one bad block. Easier to write, but slower.
  - name: Tree with one way down
    time: O(q × log n)
    note: Works with changes, and stops early.
tips:
  - If a question allows a small number of exceptions, look for a summary that says if there is any. Then search for the exceptions one by one.
  - The greatest common divisor can be joined from two halves in any order, like a sum or a largest value. So it fits into every segment tree.
  - The largest or smallest value of a part cannot be repaired with only the new number, and neither can the common divisor. Always join the two halves again.
twists:
  - change: You may swap up to three beams.
    then: Walk down into every bad part, and stop when you have found four bad beams. This takes at most a few ways down.
  - change: There are no changes.
    then: Use a table of doubled ranges with common divisors, or common divisors from both sides if the stretch is always the whole row.
  - change: You want to know the longest piece length that one swap can give.
    then: Try to leave out each beam and take the common divisor of all others. With running divisors from both sides, this takes one walk.
practice:
  name: Bash and a Tough Math Puzzle
  url: https://codeforces.com/problemset/problem/914/D
bug:
  hints:
    - In the samples, there is only one change, and it never makes a common divisor larger.
    - The beams are 5 and 6, so their common divisor is 1. The 5 becomes a 6. What does the broken line store?
  broken: 'tree[up] = gcd(tree[up], length)'
  fixed: 'tree[up] = gcd(tree[2 * up], tree[2 * up + 1])'
  why: The broken line joins the old divisor with the new length. The old beam is gone, but its effect stays in the tree forever, so a divisor can never grow again.
---
A workshop has `n` wooden beams in a row. Each one has a whole number of centimetres.

For a job, you take some beams that lie next to each other and cut all of them into equal pieces, without any rest. The pieces should be as long as possible, with a whole number of centimetres. For example, beams of 12 and 18 give pieces of 6.

The customer wants pieces of exactly `x` centimetres. Before the job, you may take away at most one beam of the stretch and put a new one in its place. The new beam can have any whole length that you like.

There are two kinds of lines in the plan of the day.

- `1 l r x` asks if the beams from `l` to `r` can give pieces of exactly `x` as the longest ones, with at most one swap. This is only a question, so no beam is really swapped.
- `2 i y` says that beam `i` is really replaced by one with `y` centimetres.

## Input

The first line has `n` and `q`. The second line has the lengths of the `n` beams. Each of the next `q` lines has one line of the plan, `1 l r x` or `2 i y`.

## Output

For each question, print `yes` or `no` on its own line.

## Limits

- `1 ≤ n, q ≤ 100,000`
- `1 ≤ l ≤ r ≤ n`
- `1 ≤ i ≤ n`
- all lengths, also `x` and `y`, are from `1` to `1,000,000,000`
- there is at least one question
