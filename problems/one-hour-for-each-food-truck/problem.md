---
title: One hour for each food truck
level: hard
topic: queues
added: 2027-01-02T12:14:00+06:00
summary: Rent neighbouring trucks for as many hours as there are trucks. How many can you pay for?
time: 1
memory: 256
samples: 2
notes:
  - The first three trucks cost 4 for the generator, and 3 × (2 + 1 + 3) = 18 for three hours. This is exactly the budget of 22. All four trucks would cost 5 + 4 × 10 = 45.
  - Even one truck alone costs 6 + 1 × 5 = 11, and this is too much.
hints:
  - Suppose that some trucks in a row are too expensive. What about the same row with one more truck?
  - So use two ends. Move the right end forward, and the left end only when the row is too expensive. The sum is easy to keep. Which part of the price is harder?
  - You need the largest value in a row whose two ends only move forward. If a later truck needs more power than an earlier one, when is the earlier one still important?
quiz:
  options: [two-pointers, heaps, binary-search]
  tell: >-
    The largest value of a moving row is needed all the time. Items come in at one end, and they leave at both ends of a line of candidates.
thinking:
  limits: >-
    There are up to 100,000 trucks, so there are about 5,000,000,000 rows. Each truck may only come in and leave once.
  slow: >-
    For each first truck, add one truck after the other, and keep the sum and the largest value, until it is too expensive.
  pattern: >-
    More trucks are never cheaper. So for each last truck, the best first truck never moves back.
  build: >-
    Keep a line of trucks that could still have the largest generator. Their values fall from front to back. When a new truck comes, take away all trucks at the back that need at most as much power, and put the new one there. The front is the largest one. While the price is above the budget, move the left end by one truck. Subtract its price per hour, and if it is at the front of the line, take it out there too. Then compare the number of trucks with the best one so far.
  corners: >-
    The row can become empty, if one truck alone is too expensive. Then the price is 0. The prices can be up to 1,000,000,000,000,000, so use large numbers. The number of hours changes with each truck.
complexity:
  time: O(n)
  space: O(n)
  why: Each truck comes into the line once and leaves it once.
method:
  name: Moving row with a line of candidates
  spot:
    - Longest stretch with a limit on its price
    - A longer stretch is never cheaper
    - The price uses the largest value
  steps:
    - Move the right end by one.
    - Drop smaller values from the back.
    - Move the left end while it is too expensive.
    - Keep the longest length.
  why: >-
    If you add a truck to a row, the largest generator, the sum and the number of hours can only grow. So if a row is too expensive, every longer row that contains it is too expensive as well. This is why the left end never has to go back. Now look at the line of candidates. If a later truck needs at least as much power as an earlier one, then each coming row that contains the earlier truck also contains the later one. So the earlier truck can never be the only largest one again, and it can be dropped. What stays is a falling list, and its first truck inside the row is the largest one of the whole row.
ways:
  - name: Every first truck
    time: O(n²)
    note: Stop as soon as it is too expensive. Good for testing.
  - name: Guess the length
    time: O(n × log(n))
    note: Halve the range of lengths, and check all rows of this length. The largest values come from the same kind of line.
  - name: Two ends and a line of candidates
    time: O(n)
    note: The fastest way, with a single walk.
tips:
  - If a longer stretch is never better, two ends that only move forward are enough.
  - For the largest value of a moving stretch, drop all earlier values that are not larger than the new one.
  - Store places and not values in the line. Then you can see when the front has left the stretch.
twists:
  - change: The trucks do not have to be neighbours.
    then: Sort them by the power they need. Go through the strongest allowed truck, and keep the cheapest other ones in a heap.
  - change: The party always takes 5 hours.
    then: Nothing else changes. Use 5 times the sum.
  - change: The price uses the largest and the smallest value.
    then: Keep two lines, one with falling values and one with rising values.
practice:
  name: Maximum Number of Robots Within Budget
  url: https://leetcode.com/problems/maximum-number-of-robots-within-budget/
bug:
  hints:
    - In the samples, the last truck of each row needs the most power.
    - Let the first truck need a very strong generator, and the second one a weak one. Which generator do both of them need?
  broken: 'const generator = power[right]'
  fixed: 'const generator = power[line[front]]'
  why: The generator must be strong enough for every truck in the row. The broken line only looks at the last one.
---
For a street party, you can rent food trucks. There are `n` trucks in a long row, and you rent some neighbouring trucks without leaving one out.

If you rent `k` trucks, the party takes exactly `k` hours. You pay two things:

- Each truck has a price per hour, and you pay it for all `k` hours.
- All trucks share one generator. Truck `i` needs a generator with the price `g`, or a more expensive one. You pay once for the generator, so you pay the largest `g` of your trucks.

Your budget is `b`. How many trucks can you rent at most?

## Input

The first line has `n` and `b`. The second line has the `n` prices of the generators. The third line has the `n` prices per hour.

## Output

Print the largest number of trucks, or 0 if you cannot rent any.

## Limits

- `1 ≤ n ≤ 100,000`
- `1 ≤ b ≤ 1,000,000,000,000,000`
- all other prices are from `1` to `100,000`
