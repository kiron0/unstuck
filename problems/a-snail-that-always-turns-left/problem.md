---
title: A snail that always turns left
level: hard
topic: geometry
added: 2027-01-02T18:16:00+06:00
summary: A snail walks straight, turns left, and walks on. When does it touch its own trail for the first time?
time: 1
memory: 256
samples: 2
notes:
  - The snail goes 2 up, 1 to the left, 1 down and then 2 to the right. On this fourth part, it crosses the first part of its trail.
  - Each part is longer than the one before, so the trail is a spiral that opens, and it never touches itself.
hints:
  - Draw some trails. Which older parts can a new part touch first? Is it possible that it touches a part from long ago, but none of the last few?
  - Draw the case where the new part hits the part from three steps ago. Which lengths do you have to compare?
  - There are two more cases, with the parts from four and five steps ago. Draw them, and write down all conditions.
quiz:
  options: [two-pointers, hashing, stacks]
  tell: >-
    A path in the plane with right angles is given. Comparing a few side lengths decides if it meets itself.
thinking:
  limits: >-
    There are up to 200,000 parts, and each one can be 1,000,000,000 long. So neither single points nor all pairs of parts can be tested.
  slow: >-
    Mark each point of the trail, and look for the first point that is already marked.
  pattern: >-
    Before the first touch, the trail is a spiral that opens, then maybe one that closes. A new part can only reach the parts next to it.
  build: >-
    Go through the parts, and compare each one only with the five parts before it. Call the lengths a, b, c, d, e and f, where f is the new one. In the first case, f crosses c, the part from three steps ago. This needs f ≥ d and e ≤ c. In the second case, f lies on the same line as b, from four steps ago, and reaches it. This needs e = c and f + b ≥ d. In the third case, f crosses a, from five steps ago. This needs d ≥ b, e ≤ c, f + b ≥ d and e + a ≥ c. The first part for which one of the cases is true is the answer.
  corners: >-
    To touch is enough, so the snail may also just arrive at its old trail. For the first parts, some of the older parts do not exist. The snail begins at a point, and this point belongs to the trail.
complexity:
  time: O(n)
  space: O(1)
  why: Each part is compared with at most five others.
method:
  name: Compare with the last five parts
  spot:
    - A path with right angles that always turns the same way
    - The first meeting with itself is asked
    - Lengths are far too large for a grid
  steps:
    - Draw all ways to meet.
    - Write each one with lengths only.
    - Test each new part with the last five.
    - Stop at the first meeting.
  why: >-
    Suppose the trail has not touched itself so far. Compare each part with the one two steps before it. As long as each one is longer, the trail is an opening spiral, and the new part runs outside of everything, so it touches nothing. Once a part is not longer, the snail turns into the inside. From then on, it walks in a room whose walls are the last few parts, and the room only gets smaller. So the new part can only hit the wall in front of it. Which part is this wall? Usually it is the part from three steps ago. Right after the change from opening to closing, the wall can be longer, and it then consists of parts from three and five steps ago. And if two parts lie on the same line, the snail runs into the end of the part from four steps ago. These are the three cases. Older parts are always behind these walls.
ways:
  - name: Mark all points
    time: O(total length)
    note: Good for testing with small lengths.
  - name: All pairs of parts
    time: O(n²)
    note: Works with large lengths, but not with many parts.
  - name: The last five parts
    time: O(n)
    note: Three conditions with a few comparisons.
  - name: First opening, then closing
    time: O(n)
    note: Walk while the spiral opens. At the change, shorten one wall if needed. Then wait until a part is not shorter than the one two steps before.
tips:
  - Draw every case before you write a condition.
  - Turning the picture changes nothing, so you never need to know the direction of a part.
  - Ask if touching counts as crossing. This decides between < and ≤.
twists:
  - change: The snail may touch its trail, but not cross it.
    then: Some of the signs ≥ and ≤ become > and <. Draw the cases again.
  - change: The snail turns left or right as it likes.
    then: The simple rule is gone. Keep all parts in a sorted structure and sweep over them with a line.
  - change: You want to know how large the area inside of the spiral is.
    then: Compute the corners from the lengths, and use the formula for the area of a polygon.
practice:
  name: Self Crossing
  url: https://leetcode.com/problems/self-crossing/
bug:
  hints:
    - In the samples, the snail never just touches its starting point.
    - Let all four parts have the length 1. Where is the snail at the end?
  broken: 'if (d <= f && e < c) return part + 1'
  fixed: 'if (d <= f && e <= c) return part + 1'
  why: If e and c are equal, the new part runs exactly through the end of the older one. This is a touch too, and the broken line misses it.
---
A snail walks on a large, flat table and leaves a trail. It begins with a straight part, then turns left by a right angle, and walks the next straight part. Then it turns left again, and so on.

You know the lengths of all `n` parts. On which part does the snail come to a point that is already on its trail? The point can be anywhere on the trail, also its starting point. The corner between two parts that follow each other does not count.

Print the number of the first such part. If this never happens, print 0.

## Input

The first line has `n`. The second line has the `n` lengths in their order.

## Output

Print the number of the part, or 0.

## Limits

- `1 ≤ n ≤ 200,000`
- each length is from `1` to `1,000,000,000`
