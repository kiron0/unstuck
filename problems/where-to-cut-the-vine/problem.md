---
title: Where to cut the vine
level: medium
topic: trees
added: 2027-01-02T01:14:00+06:00
summary: Take one knot out of a vine, and multiply the sizes of the pieces. Which result is the best, and how many knots give it?
time: 1
memory: 256
samples: 2
notes:
  - Without knot 2, the pieces have 2, 1 and 1 knots, so the score is 2. Without knot 1, it is 3 × 1 = 3. Without one of the knots 3, 4 and 5, there is a single piece with 4 knots, and this is the best score.
  - Without knot 2 or knot 3, there is one piece with 2 knots. Without knot 1, there are two pieces with one knot each, and the score is only 1.
hints:
  - Take out one knot. Which pieces are left? Think of the branches above it, and of the rest below.
  - If you know how many knots are in each branch, you can compute the score of a knot with one small formula. What about the rest of the vine?
  - The size of a branch is 1 plus the sizes of the smaller branches on it. So begin at the tips and go down to the root.
quiz:
  options: [graphs, dynamic-programming, union-find]
  tell: >-
    If one point is removed, each branch becomes a piece of its own. Branch sizes, added up from the tips, give all pieces at once.
thinking:
  limits: >-
    The vine has up to 200,000 knots, so counting the pieces again for each knot is too slow. All sizes must come from one pass. A product can be about 300,000,000,000,000.
  slow: >-
    Take out each knot, walk through all pieces, count their knots, and multiply.
  pattern: >-
    The pieces above a knot are its branches, and the piece below is everything else. Its size is n minus the size of the branch that begins at the knot.
  build: >-
    Put the knots in an order where each knot comes before the knots that grow on it. Go through this order from the back, and add the size of each knot to the one below it. At the same time, multiply the score of the lower knot by this size. In the end, multiply each score by the size of the rest, if there is a rest. Find the largest score and count it.
  corners: >-
    The root has nothing below it, so this piece does not exist, and the score must not become 0. A tip has no branches, so there is only one piece. The numbers of the knots say nothing about the order. The product can be larger than usual whole numbers in some languages.
complexity:
  time: O(n)
  space: O(n)
  why: Each knot is handled once in each direction.
method:
  name: Branch sizes from the tips to the root
  spot:
    - One point is removed from a tree
    - The sizes of the pieces matter
    - The question is asked for every point
  steps:
    - Order the points from the root to the tips.
    - Add up the sizes from the back.
    - The piece below has n minus the branch size.
    - Combine the pieces for each point.
  why: >-
    There is only one way between two knots. If a knot is taken out, two other knots stay together exactly when their way does not use it. All knots of one branch above it reach each other without it. All knots that are not above it reach each other through the lower part. And each way from one of these groups to another one goes through the knot. So the pieces are the branches and the rest. In the order from the back, all branches on a knot are complete before the knot itself is added to the one below. So each size is right when it is used.
ways:
  - name: Take out each knot and walk
    time: O(n²)
    note: Count the pieces by walking through them. Good for testing.
  - name: A function that calls itself
    time: O(n)
    note: The function returns the size of a branch. This is short, but a very long vine can be too deep for it.
  - name: Order first, then from the back
    time: O(n)
    note: The same sums without deep calls.
tips:
  - After removing one point of a tree, the pieces are its branches and the rest. Learn this picture, it comes up all the time.
  - To avoid deep calls, make a list of the points from the root on, and go through it backwards.
  - Check the root and the tips on their own. They have one kind of piece less.
twists:
  - change: A link is cut and not a knot.
    then: Then there are exactly two pieces, with the branch size and the rest.
  - change: The largest piece should be as small as possible.
    then: Take the maximum of the pieces in place of the product. The best knot is called the middle of the tree.
  - change: A knot can carry many branches.
    then: The sizes work in the same way, but the product can become gigantic. Compare sums of logarithms, or use numbers with many digits.
practice:
  name: Count Nodes With the Highest Score
  url: https://leetcode.com/problems/count-nodes-with-the-highest-score/
bug:
  hints:
    - In the samples, the root is never the best knot.
    - Try a root with two branches of 3 knots each. Which score does the root have? How large is the rest below it?
  broken: 'scores[knot] *= n - sizes[knot]'
  fixed: 'scores[knot] *= Math.max(1, n - sizes[knot])'
  why: There is no piece below the root. The broken line multiplies its score by 0.
---
A vine has `n` knots with the numbers `1` to `n`. Knot `1` is the root. Every other knot grows on exactly one knot below it, and at most two knots grow on the same knot.

If you take out one knot, the vine falls into pieces. The score of this knot is the product of the sizes of all pieces. The size of a piece is its number of knots. If there is only one piece, its size is the score.

What is the highest score, and how many knots have it?

## Input

The first line has `n`. The second line has `n - 1` numbers. They say for the knots `2` to `n` on which knot they grow.

## Output

Print the highest score and the number of knots with this score.

## Limits

- `2 ≤ n ≤ 200,000`
