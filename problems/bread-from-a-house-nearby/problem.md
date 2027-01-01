---
title: Bread from a house nearby
level: hard
topic: segment-trees
added: 2027-01-01T06:24:00+06:00
summary: Each house sells bread at its own price, and the way there costs too. Prices change. Find the cheapest offer.
time: 3
memory: 256
samples: 2
notes:
  - For house 4, the bread of house 2 costs 3 plus 2 for the way, which is 5. Later, the own bread costs only 4.
  - There is only one house.
hints:
  - Write the cost as a formula with the places a and k of the seller and the buyer. The distance is |a - k|. What does it become if a is on the left of k?
  - For sellers on the left, the cost is price - a + k. Here, k is the same for all of them. So you need the smallest "price - a" among the houses 1 to k. What is it for sellers on the right?
  - On the right, it is the smallest "price + a" among the houses k to n, minus k. Keep two trees for smallest values, one for each kind. A new price changes one place in each tree.
quiz:
  options: [fenwick-trees, heaps, binary-search]
  tell: >-
    You need the smallest value of a stretch, and single values change in between. A tree over stretches does both quickly.
thinking:
  limits: >-
    There are up to 200,000 houses and 200,000 events. Looking at all houses for each question takes up to 40,000,000,000 steps. Both a change and a question must be fast.
  slow: >-
    For each question, go through all houses, and compute the price plus the distance.
  pattern: >-
    The distance has two cases, left and right. In each case, the formula splits into a part for the seller and a part for the buyer. The seller part is a fixed number for each house until its price changes. So the questions are only for the smallest number in a stretch.
  build: >-
    Build two trees over the houses. The first one holds price - a, and the second one holds price + a. For a new price, set the place in both trees, and repair the values on the way up. For a question, take the smallest value from 1 to k in the first tree and add k. Take the smallest value from k to n in the second tree and subtract k. Print the smaller result.
  corners: >-
    People can also buy from their own house, without a way. This house is in both stretches, and this is fine. Values of the first tree can be negative. The price of a house can change many times.
complexity:
  time: O((n + q) × log n)
  space: O(n)
  why: A change repairs one way from a leaf to the top, and a question joins at most two parts on each level.
method:
  name: Split the distance, one tree for each side
  spot:
    - A price plus a distance
    - The smallest offer for a given place
    - Single prices change between the questions
  steps:
    - Replace the distance by its two cases.
    - Separate the seller from the buyer in each case.
    - Keep the seller parts in a tree for smallest values.
    - Ask one stretch on each side, and add the buyer part.
  why: >-
    Take a question for house k. Each seller a is either at most k or at least k, and a = k belongs to both. If a is at most k, the cost is price + k - a. The smallest such cost is k plus the smallest "price - a" over the houses 1 to k, because k does not depend on the seller. In the same way, the sellers from k on give the smallest "price + a" minus k. So every seller is looked at with the right cost. A change of a price touches just one seller, so one leaf in each tree is enough. All larger parts that contain this leaf are repaired on the way up.
ways:
  - name: Look at all houses
    time: O(n × q)
    note: Good for testing.
  - name: Blocks of houses
    time: O((n + q) × √n)
    note: Keep the smallest values for blocks of about 450 houses. Simple, but slower.
  - name: One tree
    time: O((n + q) × log n)
    note: Each part stores the cheapest bread delivered to its first house and to its last house. To join two parts, add the length of the one that has to be crossed.
  - name: Two trees
    time: O((n + q) × log n)
    note: Two plain trees for smallest values.
tips:
  - An absolute value in a formula often means two cases and two data structures.
  - A tree in an array is short. The children of place i are 2 × i and 2 × i + 1, and the leaves start at the size of the tree.
  - If one house may be in both stretches, no case is forgotten. For smallest values, counting it twice does no harm.
twists:
  - change: The prices never change.
    then: No tree is needed. Two walks are enough, one from the left and one from the right, each carrying the best offer.
  - change: The houses stand on a ring.
    then: Write the houses down three times in a row, and ask for the copy in the middle.
  - change: People walk at most d houses.
    then: Ask only the houses from k - d to k, and from k to k + d.
practice:
  name: Pizzeria Queries
  url: https://cses.fi/problemset/task/2206
bug:
  hints:
    - In the samples, the best offer is never on the right of the buyer.
    - There are two houses with the prices 9 and 2. What should house 1 pay?
  broken: 'answers.push(left)'
  fixed: 'answers.push(Math.min(left, right))'
  why: The broken line only looks at the houses up to the buyer. The best offer can also come from the other side.
---
Along a straight road, there are `n` houses with the numbers `1` to `n`. In each of them, people bake bread and sell it, each at their own price.

If someone in house `k` wants a bread from house `a`, it has to be brought along the road. This costs `1` for each house that it moves on, so `|a - k|` in total. People can also eat their own bread, for its normal price and without a way.

From time to time, a house changes its price. And from time to time, someone asks for the cheapest bread.

Answer all these questions.

## Input

The first line has `n` and the number of events `q`. The second line has `n` numbers, the prices at the beginning. Each of the next `q` lines is an event of one of two kinds:

- `1 k x`: from now on, bread from house `k` costs `x`
- `2 k`: someone in house `k` asks for the cheapest bread, with the way

There is at least one question.

## Output

Print one line for each question, the smallest total cost.

## Limits

- `1 ≤ n, q ≤ 200,000`
- each price is from `1` to `1,000,000,000`
