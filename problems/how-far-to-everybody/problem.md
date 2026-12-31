---
title: How far to everybody
level: medium
topic: prefix-sums
added: 2027-01-01T00:21:00+06:00
summary: Friends live along one road. For each of them, add up the distances to all the others.
time: 3
memory: 256
samples: 2
notes:
  - From the house at 1, the others are 2, 5 and 9 away, which makes 16. From the house at 3, it is 2 + 3 + 7 = 12.
  - Two friends live in the same house, so the distance between them is 0.
hints:
  - Take one friend. How do you compute the sum if all other houses are to the left?
  - For each house to the left, the distance is the own place minus the place of that house. What do you get if you add all of them up?
  - Sort the houses. For the house in place i, there are i houses to the left. Their distances add up to i times the own place minus the sum of their places. The right side works in the same way. A running total gives both sums at once.
quiz:
  options: [two-pointers, binary-search, hashing]
  tell: >-
    The sum of many differences to the same number splits into a count and a sum. In sorted order, running totals give both of them at once for each side.
thinking:
  limits: >-
    There are up to 200,000 friends, so there are nearly 40,000,000,000 distances. You must not look at each of them. Sorting and one walk are enough.
  slow: >-
    For each friend, go through all others and add up the distances.
  pattern: >-
    A distance needs an absolute value, and this is the only hard part. In sorted order, all houses on the left are smaller and all on the right are larger. So on each side, the absolute value disappears.
  build: >-
    Sort the numbers of the friends by their place. Keep the sum of all places to the left. For the house in position i of the sorted order, the left part is i times its place minus this sum. The right part is the sum of the places to the right minus the number of houses there times the own place. Store the result under the number of the friend, and add the own place to the left sum.
  corners: >-
    The answers belong in the order of the input, not in the sorted order. Friends in the same house have the distance 0, and it does not matter which one comes first. The sums can be about 200,000,000,000,000, so they do not fit into 32 bits. A single friend has the sum 0.
complexity:
  time: O(n × log n)
  space: O(n)
  why: Sorting takes most of the time. After that, each friend needs only a few additions and multiplications.
method:
  name: Split the sum into left and right
  spot:
    - Sum of distances from each item to all others
    - The items lie on a line
    - An absolute value is in the way
  steps:
    - Sort the items, and remember their numbers.
    - Keep the sum of all items on the left.
    - Compute both sides from a count and a sum.
    - Write each answer to the old number.
  why: >-
    After sorting, no house on the left has a larger place than the current one. So each distance to the left is the own place minus the other place, with no absolute value. If you add up i such differences, you get i times the own place, minus the sum of the other places. On the right, each distance is the other place minus the own one, and the sum is built in the same way. Both sides together contain every other friend exactly once. The sum on the left is known from the walk, and the sum on the right is the total minus the left part and the own place.
ways:
  - name: All pairs
    time: O(n²)
    note: Two loops. Good for testing.
  - name: From one house to the next
    time: O(n × log n)
    note: If you move a distance d to the right, all houses on the left get d farther away, and all others come d closer. So each answer follows from the one before.
  - name: Two running totals
    time: O(n × log n)
    note: Each answer stands alone, and nothing has to be updated.
tips:
  - An absolute value often disappears after sorting. Then the sum is only a count times a value and a running total.
  - Sort the numbers of the items and not the items themselves, if the answers must be in the old order.
  - The smallest of these sums always belongs to a house in the middle of the sorted order.
twists:
  - change: The friends live in a city with streets like a grid, and the distance is the steps along x plus the steps along y.
    then: Both directions are independent. Do the same work for all x and for all y, and add the results.
  - change: The road is a circle.
    then: Write the sorted places twice in a row. For each friend, one half of the circle counts as right, and a second pointer finds its end.
  - change: You want only the sum over all pairs.
    then: Add up the left parts alone. Then each pair is counted exactly once.
practice:
  name: Sum of Absolute Differences in a Sorted Array
  url: https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/
bug:
  hints:
    - In the samples, the houses are already in order from left to right.
    - The places are 5, 1 and 2. Which friend should get the first number of the output?
  broken: 'answers[i] = left + right'
  fixed: 'answers[order[i]] = left + right'
  why: The walk goes through the sorted houses, but the answers must be in the order of the input. The broken line gives each sum to the wrong friend if the input is not sorted.
---
On a long straight road live `n` friends. For each of them, you know the place of the house, measured in metres from the start of the road.

The friends want to meet on many evenings. Each time, somebody else is the host, and all the others walk to the house of the host.

For each friend, find out how many metres all the others have to walk in total if this friend is the host.

## Input

The first line has `n`. The second line has `n` numbers, the places of the houses of friend 1, friend 2 and so on.

## Output

Print `n` numbers in one line, the total for friend 1, friend 2 and so on as the host.

## Limits

- `1 ≤ n ≤ 200,000`
- each place is from `0` to `1,000,000,000`
