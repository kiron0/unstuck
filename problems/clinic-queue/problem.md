---
title: Clinic queue
level: medium
topic: greedy
added: 2026-12-28T15:00:00+06:00
summary: Every patient worries more with each minute of waiting. Choose the order that keeps the total lowest.
time: 2
memory: 256
samples: 2
notes:
  - The best order is patient 2, 3, 1. It costs 2 × 1 + 2 × 3 + 1 × 6 = 14.
  - One patient waits for their own visit only, which costs 5 × 4 = 20.
hints:
  - Trying every order is hopeless. Take a finished order and look at only two neighbours in it. When should they swap places?
  - Swapping neighbours changes nothing for anyone else. Write the cost of both orders for patients `a` and `b` and cross out what is equal.
  - Patient `a` should go before `b` when `a.time × b.worry` is less than `b.time × a.worry`. Sort by that rule.
quiz:
  options: [dynamic-programming, bitmask-dp, binary-search]
  tell: >-
    You choose an order, and swapping two neighbours changes only their own cost. If one comparison decides every swap, sorting by it gives the best order.
thinking:
  limits: >-
    200,000 patients allow sorting and not much more. So the answer is probably "sort by the right thing". The work is to find that thing.
  slow: >-
    For three patients, try all six orders by hand. Neither the shortest visit nor the highest worry always goes first. So the rule must mix both numbers.
  pattern: >-
    When a problem asks for an order, study a single swap of two neighbours. Everyone before them and after them is unaffected, so the whole problem shrinks to two people.
  build: >-
    With `a` first, `b` waits an extra `a.time`, which costs `a.time × b.worry`. With `b` first, `a` waits an extra `b.time`, which costs `b.time × a.worry`. The smaller one wins. Any order that breaks this rule somewhere can be improved by a swap, so the sorted order is the best.
  corners: >-
    Compare the products and not the fractions, so there is no rounding. When the products are equal, either order costs the same. The total can reach 400 trillion, which needs a 64-bit number in C++.
complexity:
  time: O(n log n)
  space: O(n)
  why: One sort and one pass that adds up the cost.
method:
  name: Swap two neighbours
  spot:
    - You choose an order for everything
    - The cost is a sum over all items
    - Swapping two neighbours changes nothing for the others
  steps:
    - Take two neighbours `a` and `b`, and write down the cost of both orders.
    - Cross out everything that is the same in both.
    - What is left is a rule that says who goes first.
    - 'Check that the rule is a real order: it must not run in a circle. Then sort by it.'
  why: >-
    Take the best order. If two neighbours break the rule, swapping them makes the total no worse. Repeat this, and you arrive at the sorted order without ever losing anything. So the sorted order is one of the best.
ways:
  - name: Try every order
    time: O(n!)
    note: Up to 9 or 10 patients. Use it to test your rule.
  - name: A table over all sets of patients
    time: O(2ⁿ × n)
    note: Up to about 20 patients.
  - name: Sort by the swap rule
    time: O(n log n)
    note: Any number of patients.
tips:
  - Before you trust a rule for sorting, test it against all orders of small cases. Many rules sound right and are wrong.
  - Compare products, not fractions. It avoids rounding, and nobody divides by zero.
  - Keep the products inside the exact range. Here they stay at or below 10,000.
twists:
  - change: Everybody has the same worry
    then: Then the shortest visit goes first.
  - change: Each patient has a deadline, and you want the smallest delay of anyone
    then: Sort by deadline. The same swap argument proves it.
  - change: Patients arrive during the day
    then: One sort is no longer enough, and in general there is no quick rule. Read the limits again.
practice:
  name: Queue
  url: https://codeforces.com/problemset/problem/545/D
bug:
  hints:
    - The rule in the code sounds reasonable. Test it with two patients, `1 3` and `10 20`.
    - Does a difference tell you the same thing as a ratio?
  broken: patients.sort((a, b) => a.time - a.worry - (b.time - b.worry))
  fixed: patients.sort((a, b) => a.time * b.worry - b.time * a.worry)
  why: The difference `time - worry` mixes minutes with worry points, and it favours big numbers. The swap argument gives the products, so the order depends on the ratio.
---
A small clinic has one doctor and `n` patients in the waiting room. The visit of patient `i` takes `t` minutes. Until their own visit is over, patient `i` collects `w` worry points in every minute, starting now.

The doctor can choose any order and takes no breaks. Find the smallest possible total of worry points.

## Input

The first line has `n`. Each of the next `n` lines has `t` and `w` for one patient.

## Output

Print the smallest total.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ t, w ≤ 100`
