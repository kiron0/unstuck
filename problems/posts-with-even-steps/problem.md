---
title: Posts with even steps
level: medium
topic: dynamic-programming
added: 2026-12-30T16:30:00+06:00
summary: Walk along a row of posts and use only some of them, so that each step changes the height by the same amount.
time: 1
memory: 256
samples: 2
notes:
  - The posts with the heights 1, 4, 7 and 10 are used. Each step goes up by 3.
  - Three posts have the height 5, so all steps between them are 0. No other step reaches three posts.
hints:
  - Suppose that somebody tells you the step, for example 3 up. How do you find the longest walk with this step in one pass from left to right?
  - For a fixed step, the walk that ends on a post of height h continues one that ended on height h minus the step. So remember the longest walk for each height.
  - The heights only go up to 1,000. So there are only 1,999 different steps, and you can try them all, one pass each.
quiz:
  options: [binary-search, two-pointers, geometry]
  tell: >-
    You choose some items from left to right, and what comes next depends only on the last item and the step. The best results of smaller parts can be reused.
thinking:
  limits: >-
    There are 5,000 posts, and the heights go up to 1,000. A pass for each possible step makes about 10,000,000 small steps, which is fine. Looking at all groups of three posts is not.
  slow: >-
    Choose the first two posts. They fix the step, and then you walk on and look for the next height. There are 12,500,000 pairs, and each one needs a walk along the row.
  pattern: >-
    The hard part is that two things are unknown, the step and the posts. When you fix the step from outside, only a simple question is left for each post. How long is the best walk that ends here?
  build: >-
    For each step from the largest way down to the largest way up, start with an empty list of heights. Go through the posts from left to right. The best walk that ends on this post is 1 longer than the best walk so far that ends on the height minus the step. Store it for the height of this post. Keep the longest walk of all, and change the step only if the new walk is really longer.
  corners: >-
    The step can be negative or 0. With step 0, a post looks up its own height, and this must be read before it is changed. Heights outside of the range must count as nothing. If several steps are equally good, the smallest one counts, and minus 5 is smaller than 2.
complexity:
  time: O(n × h)
  space: O(h)
  why: There are about 2 × h possible steps for the largest height h, and each one needs one pass over the n posts.
method:
  name: Fix the step, then one pass
  spot:
    - Choose items in order with equal differences
    - The values are small
    - A single fixed difference would be easy
  steps:
    - Go through all possible differences.
    - For each one, remember the best length for each last value.
    - Extend the entry for the value minus the difference.
    - Keep the longest result.
  why: >-
    Fix a step. A walk that ends on a post either has only this post, or the post before it has exactly this height minus the step and stands further left. For the walk before, only its height and its length matter. A later post of the same height always has a walk that is at least as long, because it can replace the last post of the earlier one. So it is enough to keep the newest entry for each height. Each walk with at least two posts has one step, and all possible steps are tried. So the longest one is found.
ways:
  - name: Try all first pairs
    time: O(n³)
    note: Good for testing with a few hundred posts.
  - name: A table for each pair of post and step
    time: O(n²)
    note: Independent of the heights if you use maps, but it needs a lot of memory.
  - name: One pass for each step
    time: O(n × h)
    note: The best way when the heights are small. It needs only one short list.
tips:
  - If two things are unknown, try to loop over one of them. The rest often becomes a well-known task.
  - Write the loop for one step first and test it alone. Then put the outer loop around it.
  - Clear the list for each step. Old entries belong to another step and give walks that do not exist.
twists:
  - change: The heights go up to a billion.
    then: The steps cannot be tried one by one. Store the results for pairs of posts, and find the post before with a map.
  - change: You may start with a new step once.
    then: Work out the best walk that ends at each post and the best one that starts there, and join them.
  - change: Count all walks with at least three posts.
    then: Store numbers of walks instead of the longest length, and add them up.
practice:
  name: Longest Arithmetic Subsequence
  url: https://leetcode.com/problems/longest-arithmetic-subsequence/
bug:
  hints:
    - In the samples, the best walk never goes down.
    - What does your code answer for the heights 9, 6 and 3?
  broken: for (let step = 0; step < 1000; step++) {
  fixed: for (let step = -999; step < 1000; step++) {
  why: The broken line only tries steps that stay level or go up. A walk may also go down with even steps, like 9, 6, 3. So the negative steps must be tried too.
---
On a beach, there is a row of `n` old wooden posts from west to east. You want to walk along the row from west to east, from post to post. You may begin at any post, end at any post and jump over as many posts as you like.

But the walk should feel even. Each step must change the height by the same amount. So you may go up by 3 each time, or down by 2 each time, or always stay at the same height.

How many posts can you use at most? And how much does the height change with each step?

## Input

The first line has `n`. The second line has the heights of the `n` posts from west to east.

## Output

Print two numbers, the largest number of posts and the change of height for each step. The change is negative if the walk goes down. If several changes allow the same largest number of posts, print the smallest change.

## Limits

- `2 ≤ n ≤ 5,000`
- each height is from `1` to `1,000`
