---
title: Recipes you know by heart
level: easy
topic: prefix-sums
added: 2026-12-31T17:20:00+06:00
summary: Find the largest number h so that you have cooked h of your recipes at least h times each.
time: 2
memory: 256
samples: 2
notes:
  - The recipes that were cooked 3, 5 and 4 times were all cooked at least 3 times. There are not four recipes that were cooked at least 4 times.
  - All four recipes were cooked at least 2 times. Only one was cooked at least 3 times.
hints:
  - Take a number h. How do you check if it works? And what can you say about h - 1 if h works?
  - The answer is never larger than the number of recipes. So does it matter if a recipe was cooked 1,000 times or 1,000,000 times?
  - Count how many recipes were cooked exactly 0, 1, 2 and so on up to n times, and treat everything above n as n. Then walk from n down and keep a running total. The first h at which the total is at least h is the answer.
quiz:
  options: [binary-search, heaps, hashing]
  tell: >-
    The question is how many values are at least h, for every possible h. A table of counts with a running total from the top answers all of them in one walk.
thinking:
  limits: >-
    There are up to 200,000 recipes, so checking each h with a full walk over the list can take 40,000,000,000 steps. The numbers go up to 1,000,000,000, but the answer is at most n, so a table with n + 1 places is enough.
  slow: >-
    Try h = 1, 2, 3 and so on. For each one, count the recipes that were cooked at least h times, and stop when there are too few of them.
  pattern: >-
    When h gets larger, fewer recipes reach it, and at the same time more of them are needed. So there is exactly one point where it stops working, and you only need the number of values from h upwards.
  build: >-
    Make a table with the places 0 to n. For each recipe, add 1 at its number, or at n if the number is larger. Then start at h = n with a total of 0. Add the count at h to the total. If the total is at least h, print h. Otherwise go down by one.
  corners: >-
    Numbers above n must not get lost, because they count for each h. If nothing was ever cooked, the answer is 0. The answer can be n itself.
complexity:
  time: O(n)
  space: O(n)
  why: Each recipe is counted once, and the walk from n down to 0 has n + 1 steps.
method:
  name: Count values, add up from the top
  spot:
    - You ask how many values are at least h
    - The answer cannot be larger than n
    - Values may be huge, but only small ones differ
  steps:
    - Cut every value down to at most n.
    - Count how often each value appears.
    - Add up the counts from n downwards.
    - Stop at the first h that is reached.
  why: >-
    When the walk is at h, the total holds exactly the recipes that were cooked at least h times. Cutting a value down to n does not change this, because h is never above n, and a value above n is at least h before and after the cut. The walk starts at the largest possible answer and goes down one by one. So the first h with a total of at least h is the largest number that works. At h = 0, the total is always enough, so the walk always finds an answer.
ways:
  - name: Try each number
    time: O(n²)
    note: One full walk over the list for each h. Good for testing.
  - name: Sort first
    time: O(n log n)
    note: Sort from large to small. The answer is the last place i at which the value is at least i.
  - name: Halve the range of h
    time: O(n log n)
    note: If h works, all smaller numbers work too, so binary search is possible. It needs no table.
  - name: Count and add up
    time: O(n)
    note: No sorting, and only one small table.
tips:
  - Ask how large the answer can get before you think about the size of the values. Often, everything above this border can be treated in the same way.
  - A question with "at least" is a running total from the top. A question with "at most" is one from the bottom.
  - Scientists use exactly this number to compare how often their papers are quoted. It is called the h-index.
twists:
  - change: You cook one recipe each day, and want to know the number after each day.
    then: The number can only go up by one at a time. Keep the count of recipes that have more than h cookings, and raise h when there are enough of them.
  - change: All recipes together should count, with h² cookings for the best h recipes.
    then: This is known as the g-index. Sort from large to small and compare the running sum with the square.
  - change: The list is sorted already, and it is far too long to read.
    then: Use binary search for the last place where the value is at least the place.
practice:
  name: H-Index
  url: https://leetcode.com/problems/h-index/
bug:
  hints:
    - In the samples, no recipe was cooked more often than there are recipes.
    - You have only one recipe, and you cooked it 5 times. In which place of the table is it counted?
  broken: 'counts[times]++'
  fixed: 'counts[Math.min(times, n)]++'
  why: The table only has places up to n. A recipe that was cooked more often than n times falls out of the table and is not counted at all.
---
You have a notebook with `n` recipes. Next to each one, you write down how often you have cooked it.

You say that your cooking number is `h` if there are `h` recipes that you have cooked at least `h` times each. You want this number to be as large as possible, of course.

What is your cooking number?

## Input

The first line has `n`. The second line has `n` numbers, how often you have cooked each recipe.

## Output

Print the largest possible `h`. If even `1` does not work, print `0`.

## Limits

- `1 ≤ n ≤ 200,000`
- each recipe was cooked from `0` to `1,000,000,000` times
