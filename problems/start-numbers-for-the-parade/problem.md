---
title: Start numbers for the parade
level: hard
topic: graphs
added: 2027-01-01T20:14:00+06:00
summary: Give out start numbers that keep all rules. Group 1 gets the smallest possible one, then group 2, and so on.
time: 2
memory: 256
samples: 2
notes:
  - Group 3 must be before group 1, so group 1 can have the number 2 at best. Then group 3 has the number 1, and group 2 gets the number 3.
  - Group 1 needs the groups 4 and 2 before it, so it gets the number 3. Then group 2 gets 2, and group 3 has to take the last one.
hints:
  - It looks natural to give the number 1 first. Which group should get it? Try the first sample and see what goes wrong.
  - Start from the other side. Who can get the largest number? Which of these groups loses the least by it?
  - A group can get the largest number if nobody has to come after it. Among these groups, take the one with the largest name. Then remove it and do the same for the next number.
quiz:
  options: [heaps, greedy, dynamic-programming]
  tell: >-
    Rules say who comes before whom, and an order has to be built that keeps all of them. Groups with no open rule are taken one after the other.
thinking:
  limits: >-
    There are up to 100,000 groups and 200,000 rules. Each rule can be looked at once or twice, and the choice among the free groups must be fast. A heap does this.
  slow: >-
    Try all orders, check the rules, and compare the lists of start numbers.
  pattern: >-
    What matters is the number of group 1 first. To keep it small, all other groups should move to the back as far as possible. This is decided from the back.
  build: >-
    For each group, count how many rules say that somebody comes after it. All groups with the count 0 go into a heap with the largest name at the top. Take the top group and give it the largest number that is left. Then, for each rule that ends at this group, the count of the other group gets smaller by one. If it becomes 0, this group goes into the heap too.
  corners: >-
    Going from the front and always taking the smallest free group is wrong. The output is the number of each group and not the order of the parade. The same rule can be given twice. There may be no rules at all.
complexity:
  time: O(m + n log n)
  space: O(n + m)
  why: Each rule is used once, and each group goes into the heap and out of it once.
method:
  name: Order with rules, from the back
  spot:
    - Rules say who comes before whom
    - Each item gets its own number
    - The first items want small numbers
  steps:
    - Count the rules that leave each item.
    - Put the items without such rules into a heap.
    - Give the largest free number to the largest item.
    - Take back its rules and go on.
  why: >-
    Look at the largest number n. Only a group that has nobody after it can get it. Let x be the largest name among these groups. Suppose a best plan gives n to another group y, so y is smaller than x. Now move x to the end, so that x gets n and everybody who was behind x moves one place forward. All rules are still kept, because nobody has to come after x. The group y now has a smaller number, and only x has a larger one. Since y comes before x in the list, the new plan is better. So x must get n. The same argument works for the groups that are left and the number n - 1, and so on.
ways:
  - name: Try all orders
    time: O(n! × m)
    note: Only for about 7 groups. Good for testing.
  - name: From the back, search the largest free group each time
    time: O(n² + m)
    note: The right idea, but too slow for many groups.
  - name: From the back with a heap
    time: O(m + n log n)
    note: The heap always knows the largest free group.
tips:
  - If a greedy way from the front fails, try the same question from the back.
  - Do not mix up the order of the items and the number of each item. The first list turned around gives the second.
  - Test a rule from a large name to a small one. This is where the simple way goes wrong.
twists:
  - change: The parade itself should come first in alphabetical order, so the first place gets the smallest possible group.
    then: Now go from the front, and always take the smallest free group.
  - change: The rules can contradict each other.
    then: If the heap is empty before all groups have a number, there is a circle, and no plan exists.
  - change: Several groups may have the same number if no rule is between them.
    then: The smallest number of each group is the length of the longest chain of rules that ends at it.
practice:
  name: Minimal Labels
  url: https://codeforces.com/problemset/problem/825/E
bug:
  hints:
    - In the samples, there are never more than three free groups at the same time.
    - When the top of the heap is taken away, which of its two children should move up?
  broken: 'if (child + 1 < length && heap[child + 1] < heap[child]) child++'
  fixed: 'if (child + 1 < length && heap[child + 1] > heap[child]) child++'
  why: The largest group must be at the top of the heap, so the larger child moves up. The broken line moves the smaller one, and then a wrong group is taken next.
---
In a parade, `n` groups walk one after the other. They have names from `1` to `n`, and each one needs a start number. The start numbers are also `1` to `n`, and each is given out once. The group with the start number `1` walks first.

There are `m` rules. A rule `a b` says that group `a` must walk before group `b`. So its start number must be smaller. The rules never contradict each other.

Group `1` wants a start number that is as small as possible. Among all such plans, group `2` wants a number that is as small as possible, and so on. Find the plan.

## Input

The first line has `n` and `m`. Each of the next `m` lines has a rule `a b`.

## Output

Print `n` numbers on one line, the start numbers of the groups `1` to `n`.

## Limits

- `1 ≤ n ≤ 100,000` and `0 ≤ m ≤ 200,000`
- `1 ≤ a, b ≤ n`
