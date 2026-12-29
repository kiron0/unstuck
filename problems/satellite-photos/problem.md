---
title: Satellite photos
level: hard
topic: segment-trees
added: 2026-12-29T09:17:00+06:00
summary: Satellite photos show parts of a desert and overlap each other. How large is the area on at least one photo?
time: 3
memory: 256
samples: 2
notes:
  - The photos have the areas 12 and 9. They share a part with area 1, so together they show 20.
  - The small photo lies completely inside the large one.
hints:
  - Move a vertical line from left to right over the map. On this line, some parts are covered by photos. When does the covered length change?
  - It changes only where a photo begins or ends. Between two such places, the area is the covered length times the distance. So you need the covered length after each change.
  - Split the line at all lower and upper edges. A segment tree over these pieces counts how many photos cover each part. A node that is covered itself counts with its full length. If not, take the covered lengths of its two children.
quiz:
  options: [greedy, hashing, binary-search]
  tell: >-
    A line moves over the plane, and ranges are added to it and removed again. After each change, you need one number for the whole line.
thinking:
  limits: >-
    The desert has 900 trillion square units, so you cannot mark cells. But 50,000 photos have only 100,000 left and right edges, and as many lower and upper ones.
  slow: >-
    Split the map at all edges into a grid, and mark all cells of each photo. With 100,000 lines in each direction, the grid has 10 billion cells.
  pattern: >-
    From one edge to the next, nothing changes, so a whole strip is handled in one step. At each edge, one range on the moving line gets one more or one less photo. A segment tree changes a range with about 18 nodes, and the value for the whole line is always at its top.
  build: >-
    Sort all heights. Make two events for each photo, one at the left edge that adds 1 and one at the right edge that adds -1. Sort the events by their place. For each event, first add the covered length times the distance to the last event. Then change the range of the photo in the tree. Each node stores how many photos cover it completely, and how much of it is covered at all.
  corners: >-
    A photo can end while another one still covers the same part. So count the photos, and do not only store yes or no. The marks are never passed on to the children, because each photo is removed from exactly the same nodes to which it was added. The pieces between the heights have different lengths, so use the real heights and not their numbers.
complexity:
  time: O(n log n)
  space: O(n)
  why: There are 2n events, and each one changes about 2 log n nodes of the tree.
method:
  name: A moving line with a tree
  spot:
    - You need the area or the border of many shapes together
    - The shapes have straight sides along the axes
    - The coordinates are huge, but there are few shapes
  steps:
    - Turn each shape into an event for its start and one for its end.
    - Sort the events along one axis.
    - Keep the state on the other axis in a tree.
    - Between two events, add the current length times the distance.
  why: >-
    The covered part of the moving line is the same for all places between two events. So each strip has exactly the area length times distance, and all strips together are the whole area. In the tree, a node with a count above zero is covered completely. If its count is zero, no photo covers it as a whole, but its parts can be covered, and the children know how much. So the value at the top is right after each change.
ways:
  - name: Add all areas, and subtract the shared parts
    time: exponential
    note: Works for two or three photos. For more, also the parts of three and four photos must be corrected.
  - name: A grid from all edges
    time: O(n²)
    note: With a difference table. Up to about 2,000 photos.
  - name: A moving line that goes through all pieces after each event
    time: O(n²)
    note: Simple code with an array of counts. Up to about 5,000 photos.
  - name: A moving line with a segment tree
    time: O(n log n)
    note: The usual way for large inputs.
tips:
  - Always add the area before you change the tree. The old state belongs to the strip that has just ended.
  - The tree has one leaf for each piece between two heights, and not for each height. This avoids most mistakes by one.
  - Test two equal photos. Many wrong programs fail there.
twists:
  - change: Which area is on at least two photos?
    then: Store a second length in each node, for the part that is covered twice. It depends on the count and on both lengths of the children.
  - change: How long is the border of the whole area?
    then: Add up how much the covered length changes at each event, once from left to right and once from bottom to top.
  - change: Where do the most photos overlap?
    then: Use a tree with range changes and the largest value in place of the length.
practice:
  name: Area of Rectangles
  url: https://cses.fi/problemset/task/1741
bug:
  hints:
    - In the samples, no two photos cover the same node of the tree completely.
    - Two photos cover the same part, and one of them ends. Is the part still covered?
  broken: 'count[node] = change > 0 ? 1 : 0'
  fixed: 'count[node] += change'
  why: The broken line only stores whether a part is covered. When one of two photos ends, it calls the part free, although the other photo is still there.
---
Satellites have taken `n` photos of a desert. Each photo shows a rectangle with sides along the two axes of the map. The photos can overlap in any way.

How large is the area that you can see on at least one photo?

## Input

The first line has `n`. Each of the next `n` lines has `x1`, `y1`, `x2` and `y2`. The photo goes from `x1` to `x2` in one direction and from `y1` to `y2` in the other.

## Output

Print the area that is on at least one photo.

## Limits

- `1 ≤ n ≤ 50,000`
- `0 ≤ x1 < x2 ≤ 30,000,000`
- `0 ≤ y1 < y2 ≤ 30,000,000`
