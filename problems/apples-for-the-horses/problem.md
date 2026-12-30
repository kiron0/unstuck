---
title: Apples for the horses
level: medium
topic: greedy
added: 2026-12-30T08:20:00+06:00
summary: A stronger horse must get more apples than the weaker one next to it. How few apples are enough for the whole row?
time: 1
memory: 256
samples: 2
notes:
  - The horses get 1, 2, 4, 3, 2 and 1 apples. The third one is stronger than both of its neighbours, and one of them already has 3.
  - No horse is stronger than its neighbour, so one apple each is enough.
hints:
  - Look only at the left neighbours for a moment. How many apples does each horse need, if you go from left to right?
  - One more than the left neighbour if it is stronger, and else 1. Now do the same for the right neighbours, from the other end. What does a horse need if both rules count?
  - It needs the larger one of the two numbers. This is enough for both rules, and less is not possible.
quiz:
  options: [graphs, binary-search, hashing]
  tell: >-
    Each horse should get as few apples as its neighbours allow. If you go through the row in the right order, the smallest choice for each one is already final.
thinking:
  limits: >-
    There are up to 200,000 horses. Repairing the row again and again can take billions of steps.
  slow: >-
    Start with one apple each. If a stronger horse does not have more than its neighbour, give it one more than the neighbour, and check the whole row again.
  pattern: >-
    The rule has two sides, left and right. Each side alone is easy, because the needs only flow in one direction.
  build: >-
    Go from left to right. A horse that is stronger than its left neighbour gets one apple more than this neighbour, and all others get 1. Then go from right to left. If a horse is stronger than its right neighbour, it needs at least one more than this one. Keep the larger number. Then add up all apples.
  corners: >-
    Horses of equal strength have no rule between them, even if one gets 1 and the other 5. In the second pass, do not replace a larger number from the first pass. With one horse, the answer is 1. For a long rising row, the sum is about 20 billion.
complexity:
  time: O(n)
  space: O(n)
  why: You go through the row twice and add up once.
method:
  name: One pass for each side
  spot:
    - Each item has rules about its left and its right neighbour
    - All values should be as small as possible
    - One side alone is easy
  steps:
    - Handle the rules for the left side from left to right.
    - Handle the rules for the right side from right to left.
    - Take the larger value for each item.
  why: >-
    After the first pass, each horse has the smallest number that the left rules allow. This number is the length of the rising row that ends at the horse. In the same way, the second pass gives the length of the falling row that begins there. Each horse needs at least both numbers, so the larger one is a lower limit. It is also enough. If a horse is stronger than its left neighbour, its left number is larger than the one of the neighbour. The right number of the neighbour is 1, because the row does not fall there. So the horse has more than the neighbour in all cases. The same is true for the other side.
ways:
  - name: Repair until all are happy
    time: O(n²)
    note: Simple, and good for checking.
  - name: One pass for each side
    time: O(n)
    note: The clearest fast way.
  - name: From weak to strong
    time: O(n log n)
    note: Sort the horses by strength. When a horse has its turn, all weaker neighbours are finished, so it takes one more than the larger of them.
  - name: Count hills
    time: O(n)
    note: Go through the row once, and count how long it rises and falls. This needs no list, but the top of each hill must be handled with care.
tips:
  - If a rule looks to both sides, try to split it into two rules, one for each side.
  - Draw the row as a line with hills. The apples start with 1 in each valley and grow up to the tops.
  - Read the rule for equal items very carefully. It changes the answer a lot.
twists:
  - change: Equal neighbours must get the same number of apples.
    then: Join equal neighbours into one group first. Then use the two passes on the groups, and count each group with its size.
  - change: The horses stand in a circle.
    then: Start at one of the weakest horses. It gets one apple for sure, if it is not stronger than anybody.
  - change: The horses stand in a field, and each one has any number of neighbours.
    then: Go from weak to strong. This works for any network.
practice:
  name: Candy
  url: https://leetcode.com/problems/candy/
bug:
  hints:
    - In the samples, the way down from the strongest horse is at least as long as the way up.
    - The strengths are 1, 2, 3, 4 and 1. How many apples does the fourth horse get in the first pass, and what happens in the second one?
  broken: 'if (horses[i] > horses[i + 1]) apples[i] = apples[i + 1] + 1'
  fixed: 'if (horses[i] > horses[i + 1]) apples[i] = Math.max(apples[i], apples[i + 1] + 1)'
  why: The broken line forgets what the horse already needs because of its left neighbour. The top of a hill then gets too few apples.
---
In a stable, `n` horses stand in a row. Every evening, they get apples. Each horse knows how strong it is, and it can see the bucket of the horse on its left and on its right.

A horse gets angry if it is stronger than the horse next to it but does not have more apples. If two horses next to each other are equally strong, they do not care who has more. And each horse wants at least one apple.

What is the smallest number of apples that keeps all horses calm?

## Input

The first line has `n`. The second line has the strengths of the horses from left to right.

## Output

Print the smallest number of apples for all horses together.

## Limits

- `1 ≤ n ≤ 200,000`
- each strength is from `1` to `1,000,000,000`
