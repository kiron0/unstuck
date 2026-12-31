---
title: Bands for three stages
level: hard
topic: heaps
added: 2026-12-31T16:23:00+06:00
summary: Each band draws a different crowd on each of three stages. Give every stage its number of bands and fill the festival.
time: 2
memory: 256
samples: 2
notes:
  - Band 1 plays on the first stage for 10 visitors, band 2 on the second one for 8, and the bands 3 and 4 play on the third one for 9 and 6. This makes 33.
  - The bands 2, 3 and 1 play on the first, second and third stage, for 9, 8 and 5 visitors.
hints:
  - Think of only two stages first. If you know how many bands each of them gets, which bands should go where?
  - With two stages, you sort by the difference of the two numbers. Now sort by the first number minus the second one. Which bands of the first two stages come earlier in this order?
  - All bands of the first stage come before all bands of the second stage. So there is a cut in the row. The first stage takes its best bands from the left of the cut, the second one from the right, and all others go to the third stage. Compute the best choice for all cuts with a heap from each side.
quiz:
  options: [greedy, dynamic-programming, network-flow]
  tell: >-
    Sorting settles two of the groups against each other. For the third one, you need the best few items of each beginning and of each end of the row, and a heap keeps them up to date.
thinking:
  limits: >-
    There are up to 100,000 bands. A table over the number of bands and the places used on two stages is far too large. Sorting and two walks with a heap take a few million steps.
  slow: >-
    Go through the bands one by one, and keep the best total for each number of places used on the first and on the second stage. This works for about 60 bands.
  pattern: >-
    Send everybody to the third stage first. Then moving a band to the first or the second stage changes the total by a fixed amount. If only the first two stages existed, their difference would decide. This gives an order in which the two groups never cross.
  build: >-
    Add up the numbers for the third stage. Sort the bands by first number minus second number, from large to small. Walk from the left and keep the x best gains for the first stage in a heap, with their sum. Note this sum for each beginning of the row. Do the same from the right for the second stage and its y bands. Then try each cut that leaves at least x bands on the left and at least y on the right, and take the best sum of both sides.
  corners: >-
    A stage can get no band at all, and then its sum is always 0. Gains can be negative, but the number of bands on each stage is fixed, so you may have to take them. The last cut leaves exactly y bands on the right, and it counts too. Totals have up to 14 digits.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting and one push and at most one pop for each band on both walks take the most time. Trying all cuts takes n steps.
method:
  name: Sort two groups apart, cut, and use two heaps
  spot:
    - Three groups with fixed sizes
    - Each item has a value for each group
    - With two groups, sorting by the difference would do
  steps:
    - Start with everything in the third group.
    - Sort by the difference of the first two.
    - Best sums for each beginning with a heap.
    - Best sums for each end with a heap.
    - Try each cut.
  why: >-
    Take a best plan, and suppose that a band P on the second stage comes before a band Q on the first stage in the sorted row. Then the first number minus the second one is at least as large for P as for Q. If you swap both, the total changes by the difference of P minus the difference of Q, which is not negative. So you can swap until all bands of the first stage come before all bands of the second one, and the plan is still a best one. Then there is a cut between them. For this cut, the plan takes x bands on the left and y on the right, and the heaps find the best such choice. The other way round, each cut and each choice is a possible plan. So the best over all cuts is the answer.
ways:
  - name: Table over places on two stages
    time: O(n × x × y)
    note: No idea needed. Good for testing with small numbers.
  - name: Cheapest flow
    time: O(n² log n)
    note: Bands on one side, stages on the other. It is right for any number of stages, but too slow here.
  - name: One cut and two heaps
    time: O(n log n)
    note: Sort once, walk twice, and combine.
tips:
  - Move to fewer cases. Put all items in one group, and then only talk about gains.
  - To keep the k best items of a growing list, use a heap with the smallest one on top. If it gets larger than k, throw out the top.
  - Results for all beginnings and all ends of a row are a strong pair. Together they answer every cut in one step.
twists:
  - change: There are only two stages.
    then: Then the cut is known, because the first x bands of the sorted row go to the first stage. No heap is needed.
  - change: The numbers of bands on the stages are free.
    then: Each band simply goes to its best stage.
  - change: There are ten stages.
    then: The trick with one cut does not work any more. Use a flow between stages, where a step moves the best band from one stage to another one.
practice:
  name: Coins
  url: https://atcoder.jp/contests/agc018/tasks/agc018_c
bug:
  hints:
    - In the samples, some earlier cut gives the best total too.
    - There are two bands, one for the first and one for the second stage. How many cuts are there, and which ones does the loop try?
  broken: 'for (let cut = x; cut < n - y; cut++) {'
  fixed: 'for (let cut = x; cut <= n - y; cut++) {'
  why: The cut that leaves exactly y bands on the right is possible too. If the third stage gets no bands, it is even the only one.
---
A festival has three stages, and `n` bands want to play. Each band plays exactly once.

The first stage has time for exactly `x` bands and the second one for exactly `y` bands. All other bands play on the third stage.

The stages are very different, so the same band draws a different number of visitors on each of them. The organisers know these three numbers for each band.

Choose a stage for each band so that the total number of visitors is as large as possible.

## Input

The first line has `n`, `x` and `y`. Each of the next `n` lines has three numbers for one band, the visitors on the first, the second and the third stage.

## Output

Print the largest possible total number of visitors.

## Limits

- `1 ≤ n ≤ 100,000`
- `0 ≤ x, y`, and `x + y ≤ n`
- each number of visitors is from `1` to `1,000,000,000`
