---
title: Swim sets
level: easy
topic: dynamic-programming
added: 2026-12-29T06:16:00+06:00
summary: Split a swimming session into sets, with at least one long one. Count all the plans.
time: 1
memory: 256
samples: 2
notes:
  - Only 1 + 3 and 3 + 1 have a set of three lengths. A set of four is too long.
  - There are 15 plans with sets of at most four lengths. Only one of them, 1 + 1 + 1 + 1 + 1, has no set with two or more.
hints:
  - Forget the long set for a moment. How do you count all plans for n lengths, if you know the numbers for all shorter sessions?
  - Look at the last set. It has 1, 2, 3 or up to k lengths, and what comes before it is a plan for the rest. So add up the numbers for these shorter sessions.
  - Now "at least one long set". It is easier to count the plans without any long set, because then every set just has fewer than d lengths. Subtract them from all plans.
quiz:
  options: [greedy, heaps, two-pointers]
  tell: >-
    You count all ways to reach a number with steps of limited size. After the last step is taken away, the same question is left with a smaller number.
thinking:
  limits: >-
    There can be up to 2,000 lengths, and the number of plans has hundreds of digits. So you cannot list them, but a table with n rows and k steps for each takes only 4 million steps.
  slow: >-
    Build every plan set by set, and check at the end whether there is a long one. The number of plans nearly doubles with each length.
  pattern: >-
    Plans that end with different last sets are different, so their numbers can be added. That gives a table with one number for each session length. And "at least one" is the opposite of "none". Counting "none" needs no memory of what happened before, only a smaller limit.
  build: >-
    Write a function that counts all plans when a set has at most a given number of lengths. It starts with one plan for zero lengths, the empty one. For each session length, it adds the numbers for all possible last sets. Call it once with `k` and once with `d - 1`, and subtract.
  corners: >-
    The numbers are huge, so take the remainder after each addition. But then the first result can be smaller than the second one, and the difference is negative. Add the modulus once before the last remainder. If `d` is 1, the second count allows no sets at all, and it is zero.
complexity:
  time: O(n × k)
  space: O(n)
  why: For each session length, all possible last sets are added, and this is done twice.
method:
  name: All minus none
  spot:
    - You count ways, and at least one part must be special
    - Without the special part, the rules get simpler
    - The parts come one after another and add up to a number
  steps:
    - Count all ways with a table over the total.
    - Count the ways without any special part with the same table and a smaller limit.
    - Subtract, and keep the result positive.
  why: >-
    Each plan has either no long set or at least one. So all plans minus the plans without a long set are exactly the wanted ones. Each plan is counted once in the table, because it has exactly one last set, and the part before it is a plan for a shorter session.
ways:
  - name: List all plans
    time: O(2^n)
    note: Up to about 20 lengths.
  - name: Two tables, one for "long set seen" and one for "not yet"
    time: O(n × k)
    note: Just as fast, and helpful when the rule gets more difficult.
  - name: All minus none
    time: O(n × k)
    note: One short function, called twice.
  - name: The same with a sliding sum
    time: O(n)
    note: The sum of the last k numbers changes by only two values each time. Needed for a million lengths.
tips:
  - When you read "at least one", try to count "none" first.
  - The table starts with one way for zero. If this feels strange, call it the empty plan.
  - After a subtraction with remainders, always add the modulus.
twists:
  - change: The order of the sets does not matter
    then: Put the loop over the set sizes outside and the loop over the lengths inside. Then each mix is counted once.
  - change: Exactly one long set
    then: Use two tables. A long set leads from the first to the second one, and there it is not allowed any more.
  - change: Up to 10^18 lengths, but k is at most 50
    then: Write one step as a matrix, and use fast powers.
practice:
  name: k-Tree
  url: https://codeforces.com/problemset/problem/431/C
bug:
  hints:
    - The samples have small numbers. What changes when they get larger than the modulus?
    - The number of all plans is larger than the number without a long set. Is this also true for the remainders?
  broken: 'return (count(k) - count(d - 1)) % MOD'
  fixed: 'return (count(k) - count(d - 1) + MOD) % MOD'
  why: Both numbers are only remainders. The larger number can have the smaller remainder, and then the difference is negative.
---
A swimmer wants to swim exactly `n` lengths today. The session is split into sets with a break between them, and each set has at least `1` and at most `k` lengths.

The coach also wants at least one long set, with `d` or more lengths.

A plan is the list of all sets in their order. So `1 + 3` and `3 + 1` are different plans. Count the plans that follow both rules.

## Input

One line with `n`, `k` and `d`.

## Output

Print the number of plans modulo `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 2,000`
- `1 ≤ d ≤ k ≤ 2,000`
