---
title: Cheapest lunch menus
level: medium
topic: heaps
added: 2026-12-31T12:20:00+06:00
summary: A menu is one main dish and one dessert. List the k cheapest totals without looking at all of them.
time: 2
memory: 512
samples: 2
notes:
  - The menus cost 3 + 1, 3 + 2, 5 + 1 and so on. The three cheapest totals are 4, 5 and 6.
  - There are only two menus.
hints:
  - Sort the dishes and the desserts by price. Which menu is the cheapest one? And which menus could be the second one?
  - Imagine a table with a row for each dish and a column for each dessert. The totals grow to the right and downwards. So the next one is always just behind a menu that you have already taken.
  - Keep the candidates in a heap. When you take the menu in row i and column j, add its right neighbour. If it was in the first column, add the first menu of the next row too.
quiz:
  options: [binary-search, two-pointers, greedy]
  tell: >-
    You want the smallest results one after another, and each one opens only a few new candidates. The best candidate has to be found again and again.
thinking:
  limits: >-
    With 100,000 dishes and 100,000 desserts, there are 10,000,000,000 menus. But you need at most 100,000 of them. So the work should depend on k, and not on the number of menus.
  slow: >-
    Compute all totals, sort them, and take the first k. This is fine for about 1,000 dishes and 1,000 desserts.
  pattern: >-
    With both lists sorted, each row of the table is sorted as well. So you merge many sorted rows, and only the first unused menu of each row can be the next one.
  build: >-
    Sort both lists. Put the menu of the cheapest dish and the cheapest dessert into a heap. Then do this k times. Take the smallest total from the heap and print it. Add the menu with the same dish and the next dessert. If it had the first dessert, also add the next dish with the first dessert. In this way, a row is opened only when it can matter.
  corners: >-
    Different menus can have the same total, and each one counts. No menu may get into the heap twice, and this is why a new row is opened only from the first column. At the end of a row or of the list of dishes, there is nothing to add. If k is the number of all menus, the heap is empty at the end.
complexity:
  time: O(n log n + m log m + k log k)
  space: O(n + m + k)
  why: After sorting, each step takes one menu from the heap and adds at most two.
method:
  name: Merge sorted rows with a heap
  spot:
    - The k smallest results of combining two lists
    - Far too many combinations to list
    - Each row of the table is sorted
  steps:
    - Sort both lists.
    - Begin with the smallest combination.
    - Take the best candidate from the heap.
    - Add the candidates that it opens.
  why: >-
    Look at any menu that has not been taken yet. In the table, walk from it to the left and then up in the first column, until you meet the first menu whose predecessor has been taken. This one is in the heap, and it is not more expensive than the menu where you began. So the cheapest menu in the heap is at most as expensive as every menu that is left. Each menu has only one predecessor, on its left or, in the first column, above it. So it gets into the heap exactly once.
ways:
  - name: List all totals and sort
    time: O(n × m log(n × m))
    note: Simple. Good for testing.
  - name: All rows in the heap from the beginning
    time: O((n + k) log n)
    note: Put the first menu of each dish into the heap. A bit shorter, but the heap is large even for small k.
  - name: Search the limit by halving
    time: O((n + m) log v + k log k)
    note: Find the total below which there are about k menus, by counting with two fingers. Then list only these. No heap is needed.
tips:
  - If you need only the first k results, look for an order in which each result opens the next few.
  - Give each candidate exactly one predecessor. Then you need no set to avoid doubles.
  - The heap needs only the total and the place in the table. You can compute everything else.
twists:
  - change: A menu also has a drink from a third list.
    then: Let a menu open the next drink. If it has the first drink, it opens the next dessert, and if it has the first dessert as well, the next dish.
  - change: You want only the k-th total, and k can be 10,000,000,000.
    then: Search the value by halving, and count how many totals are at most this large.
  - change: Some dishes and desserts do not go together.
    then: Take them from the heap as usual, but do not print them. This is fine if there are only a few such pairs.
practice:
  name: Find K Pairs with Smallest Sums
  url: https://leetcode.com/problems/find-k-pairs-with-smallest-sums/
bug:
  hints:
    - In the samples, k is so small that no menu gets into the heap twice.
    - The menu in row 1 and column 2 can be reached from the left and from above. Which of these two should add it?
  broken: 'if (dish + 1 < n) push([dishes[dish + 1] + sweets[sweet], dish + 1, sweet])'
  fixed: 'if (!sweet && dish + 1 < n) push([dishes[dish + 1] + sweets[sweet], dish + 1, sweet])'
  why: The broken line opens the menu below from every column. Then most menus are added from the left and from above, so their totals are printed twice.
---
A small restaurant offers `n` main dishes and `m` desserts. A lunch menu is one main dish together with one dessert, and it costs the sum of both prices.

The owner wants to print a list with the `k` cheapest menus. If two menus cost the same, both are on the list, one after the other.

Print the prices on this list.

## Input

The first line has `n`, `m` and `k`. The second line has the prices of the `n` main dishes. The third line has the prices of the `m` desserts. The prices are in any order.

## Output

Print the `k` smallest menu prices on one line, from the cheapest to the most expensive.

## Limits

- `1 ≤ n, m, k ≤ 100,000`
- `k` is at most the number of different menus, `n × m`
- each price is from `1` to `1,000,000,000`
