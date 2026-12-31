---
title: Coats for a cold day
level: easy
topic: greedy
added: 2026-12-31T21:20:00+06:00
summary: Each child needs a coat of at least some size. Hand out the coats so that as many children as possible get one.
time: 2
memory: 256
samples: 2
notes:
  - The child who needs 90 gets 95, and the one who needs 110 gets 120. For the one who needs 130, no coat is large enough.
  - Both children would fit into the coat of size 140, but there is only one.
hints:
  - Who is the easiest child to make happy? Which coat would you give to this child, a huge one or a small one that just fits?
  - If the smallest coat is too small for the child who needs the least, can anybody use it?
  - Sort both lists. Go through the coats from small to large, and always look at the first child who has no coat yet. If the coat is large enough, this child takes it. If not, nobody can use this coat.
quiz:
  options: [matching, binary-search, heaps]
  tell: >-
    A child who needs less can wear everything that a child who needs more can wear. With such an order, two sorted lists and one rule are enough, and no plan has to be changed later.
thinking:
  limits: >-
    There are up to 200,000 children and 200,000 coats, so looking for a coat with a full walk for each child takes 40,000,000,000 steps. Sorting both lists and one walk are fine.
  slow: >-
    For each child, from the smallest need to the largest, look through all coats that are left, and take the smallest one that fits.
  pattern: >-
    The needs are in one line. If a coat fits a child, it fits all children who need less. So the child with the smallest need is never a problem for the others, as long as this child takes the smallest coat that fits.
  build: >-
    Sort the needs and the coats. Keep a pointer to the first child without a coat. For each coat from small to large, compare it with the need of this child. If it is large enough, move the pointer to the next child. At the end, the pointer says how many children have a coat.
  corners: >-
    A coat with exactly the needed size fits. There can be more coats than children, so stop when the pointer reaches the end. Maybe no coat fits at all, and then the answer is 0.
complexity:
  time: O(n log n + m log m)
  space: O(1)
  why: Sorting takes the most time. After that, each coat is looked at once.
method:
  name: Two sorted lists, smallest that fits
  spot:
    - Items of one list go to items of another list
    - Each needs at least some value
    - Only the number of pairs counts
  steps:
    - Sort both lists.
    - Take the item with the smallest need.
    - Give it the smallest value that is enough.
    - Throw away values that are too small.
  why: >-
    Take the smallest coat. If it is too small for the child with the smallest need, it is too small for everybody, and it can be thrown away. If it fits this child, there is a best plan in which this child wears it. Look at any best plan. If the coat is not used there, give it to this child in place of the coat in the plan, or as an extra one. If another child wears it, and this child wears a different one, swap both. The other coat is at least as large, so it still fits the other child, because the small one did. If this child has no coat in the plan, hand the coat over from the other child, and the number stays the same. So the step is always safe, and what is left is the same task with fewer coats.
ways:
  - name: Look through all coats
    time: O(n × m)
    note: Smallest need first, and each time the smallest coat that fits. Good for testing.
  - name: Largest need first
    time: O(n log n + m log m)
    note: Give the largest coat to the child with the largest need that it fits. This is right as well, and it is the same idea from the other end.
  - name: Pairs with chains of changes
    time: O(n × m × n)
    note: A general method for any rule about who fits what. It is not needed, because sizes have an order.
  - name: Two sorted lists
    time: O(n log n + m log m)
    note: One loop and one pointer.
tips:
  - If every choice for one item is also a choice for another one, handle the picky item with care and the easy item with the smallest thing that works.
  - Prove a greedy rule with a swap. Take a best plan and change it to your choice without losing anything.
  - Decide what happens if both values are equal before you write the comparison.
twists:
  - change: A coat may be at most 10 sizes too large.
    then: Now a coat can also be too large. If it is too large for the first child, this child gets nothing, and you go to the next child with the same coat.
  - change: Each coat has a price, and all children must get one as cheaply as possible.
    then: Go through the children from the largest need to the smallest. Put all coats that fit into a heap, and take the cheapest one.
  - change: Each coat can be worn by two children, one after the other.
    then: Put each coat into the list twice.
practice:
  name: Assign Cookies
  url: https://leetcode.com/problems/assign-cookies/
bug:
  hints:
    - In the samples, no coat has exactly the size that a child needs.
    - A child needs size 100, and there is one coat of size 100. What does the program say?
  broken: 'if (dressed < n && coat > needs[dressed]) dressed++'
  fixed: 'if (dressed < n && coat >= needs[dressed]) dressed++'
  why: A coat of exactly the needed size fits. The broken line only takes coats that are larger.
---
On a cold day, `n` children come to a school without a coat. The school has a box with `m` old coats.

Each child needs a coat of at least a certain size. A larger coat is fine too. Each child gets at most one coat, and no coat can be shared.

How many children can go home with a coat?

## Input

The first line has `n` and `m`. The second line has `n` numbers, the smallest size that each child can wear. The third line has `m` numbers, the sizes of the coats.

## Output

Print the largest possible number of children with a coat.

## Limits

- `1 ≤ n, m ≤ 200,000`
- all sizes are from `1` to `1,000,000,000`
