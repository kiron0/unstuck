---
title: Silence between two posts
level: hard
topic: network-flow
added: 2027-01-02T05:10:00+06:00
summary: Light signals go along rows and columns from post to post. How many posts must go dark to stop a message?
time: 2
memory: 256
samples: 2
notes:
  - Without the two posts in the top row, A reaches nobody in its row, and there is no other post in its column. One post is not enough, because there are two ways that share no post.
  - A and B are in the same row, so B always sees the light of A.
hints:
  - A message enters a row and can then be seen by every post in this row. So what matters is only which rows and columns it has reached. What does a single post do for them?
  - A post joins its row with its column. So draw a network whose points are the rows and the columns. What are the links, and what does it mean to switch off a post?
  - You look for the fewest links that separate the start from the goal. This is the same as the largest number of ways from start to goal that share no link. Where do the ways start and end?
quiz:
  options: [graphs, union-find, matching]
  tell: >-
    The fewest things to take away so that two places are separated is a smallest cut. It is as large as the largest flow.
thinking:
  limits: >-
    There are at most 100 rows and 100 columns, but up to 10,000 posts. So a network with one point for each row and column is small, and one with a point for each post is large.
  slow: >-
    Try all choices of posts to switch off, from small to large, and follow the message each time.
  pattern: >-
    Each post is the only link between its row and its column at this place. Taking away the fewest links between two points is a question for the largest flow.
  build: >-
    Make a point for each row and each column, and two more for the start and the goal. Each normal post links its row and its column in both directions, with room for 1. The start is linked to the row and the column of A, and the row and the column of B are linked to the goal, all with endless room. Now search for a way from start to goal with room left, use it, and give the room back in the other direction. Repeat this until there is no way any more. The number of ways is the answer.
  corners: >-
    If A and B share a row or a column, nothing helps, and the answer is -1. A post can pass a message from its row to its column and also the other way, so the link needs both directions. If B cannot be reached at all, the answer is 0. Posts between two others do not block the light.
complexity:
  time: O((h + w)³)
  space: O((h + w)²)
  why: Each search looks at all pairs of points, and there are at most h + w ways.
method:
  name: Rows and columns as points
  spot:
    - Things in a grid act along rows and columns
    - Two places should be separated
    - The fewest things to take away
  steps:
    - Make a point for each row and column.
    - Turn each thing in the grid into a link.
    - Connect the start and the goal without a limit.
    - Compute the largest flow.
  why: >-
    A message moves from post to post, and each step stays in one row or one column. So it is the same as a walk over rows and columns, where each change from a row to a column or back uses the post at the crossing. If a post is dark, exactly this link is missing. So the message is stopped exactly if the links that are left do not connect the start with the goal. Every set of links that separates them must have at least one link from each way, so it is at least as large as the number of ways without a shared link. And the rule about the largest flow and the smallest cut says that there is a set that is just as large.
ways:
  - name: Try all choices
    time: O(2ᵖ × p)
    note: For up to about 12 posts. Good for testing.
  - name: One point for each post
    time: too much
    note: Each post is split into two points, and neighbours in a row or column are linked. This is correct, but there are up to a million links.
  - name: One point for each row and column
    time: O((h + w)³)
    note: At most 202 points, so even a simple table for the room is small.
tips:
  - If things in a grid act on a whole row and a whole column, think of a network with rows and columns as points.
  - Questions with "the fewest to take away so that A cannot reach B" are often solved with the largest flow.
  - Use a number that is larger than every possible answer for links that must not be cut.
twists:
  - change: Each post has a price for switching it off.
    then: Use the price as the room of the link. The rest stays the same.
  - change: Posts block the light, so only the next post in each direction sees it.
    then: Then each post needs two points, and it is linked only with its direct neighbours.
  - change: A message should use as few steps as possible.
    then: This is a search in waves over rows and columns. No flow is needed.
practice:
  name: Lotus Leaves
  url: https://atcoder.jp/contests/arc074/tasks/arc074_d
bug:
  hints:
    - In sample 2, A and B are in the same row. What else could be the same?
    - Try a field with only one column, with A at the top and B at the bottom.
  broken: 'if (rowA === rowB) return -1'
  fixed: 'if (rowA === rowB || columnA === columnB) return -1'
  why: Two posts in the same column also see each other directly, so no other post matters. The broken line only checks the rows.
---
A field is a grid with `h` rows and `w` columns. On some squares, there is a signal post with a lamp. When a post lights its lamp, all posts in the same row and all posts in the same column can see it, no matter how far away they are. Posts do not block the light.

Post `A` sends a message. Every post that sees the message lights its own lamp and sends it on. So at some time, it may arrive at post `B`.

You want to stop this. You can switch off posts before `A` begins, but not `A` and `B` themselves. How many posts do you have to switch off at least, so that the message never arrives at `B`?

## Input

The first line has `h` and `w`. Then `h` lines follow with `w` characters each. `#` is a post, `.` is an empty square, and `A` and `B` are there exactly once.

## Output

Print the smallest number of posts. If it is not possible, print `-1`.

## Limits

- `1 ≤ h, w ≤ 100`
- `h × w` is at least `2`
