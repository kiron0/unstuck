---
title: What did it cost back then
level: medium
topic: binary-search
added: 2026-12-31T05:20:00+06:00
summary: A shop keeps a list of all price changes. For an item and a day, find the price that was valid on this day.
time: 2
memory: 512
samples: 2
notes:
  - On day 10, the tea still had its price from day 3. The new price came on day 12. On day 2, there was no price yet.
  - The shop never sold salt.
hints:
  - Which change is the important one for a question?
  - It is the last change of this item that is not later than the day. If you only had the changes of this item, how would you find it quickly?
  - Make one list for each item. The days in it are already sorted, because the changes come in the order of time. Then find the right place by halving.
quiz:
  options: [hashing, stacks, prefix-sums]
  tell: >-
    You look for the last entry that is not later than a given day, and the entries are sorted by day.
thinking:
  limits: >-
    There can be 100,000 changes and 100,000 questions. If each question goes through all changes, this takes 10,000,000,000 steps. One question should need about 20 steps.
  slow: >-
    For each question, go through all changes from the beginning and remember the last fitting price. This works for a few thousand lines.
  pattern: >-
    For one item, the changes cut the time into parts, and in each part one price is valid. So a question asks in which part a day lies. This is a search in a sorted list.
  build: >-
    Use a map from the name to two lists, the days and the prices. Read the changes and add each one at the end of the lists for its item. For a question, look up the lists. Then count by halving how many days are not later than the day in the question. If this number is 0, there was no price yet. Otherwise, the price stands one place before it.
  corners: >-
    A change is valid from its day on, so equal days fit. An item may never appear in the changes. An item can be free, so a price of 0 is a real answer and does not mean that nothing was found.
complexity:
  time: O((n + q) log n)
  space: O(n)
  why: Each change is added once. Each question needs one look into the map and at most 17 steps of halving.
method:
  name: History with a search by time
  spot:
    - Values change over time
    - Questions ask about any moment
    - The changes of each thing are sorted
  steps:
    - Keep one list of changes for each thing.
    - Count the changes up to the moment.
    - Take the last of them.
    - Handle the case that there is none.
  why: >-
    The price on a day comes from the last change up to this day, and nothing later can matter. In the list of one item, the days rise. So all fitting days stand at the beginning, and all others behind them. In each step of the search, everything before the lower border fits, and everything from the upper border on does not. The space between them halves each time until both borders meet, right after the last fitting change.
ways:
  - name: Go through all changes for each question
    time: O(n × q)
    note: No extra lists. Good for testing.
  - name: Sort the questions by day
    time: O((n + q) log q)
    note: Walk through changes and questions together and keep only the current prices. Works if all questions are known before.
  - name: One list for each item and a search by halving
    time: O((n + q) log n)
    note: Answers each question at once.
tips:
  - Learn one version of the search by halving by heart. For example, count how many entries fit, and then look one place before.
  - Do not use zero or an empty text as a sign for not found, if this can be a real value.
  - Databases use the same idea to show old versions of their data.
twists:
  - change: The changes do not come in the order of time.
    then: Sort the list of each item once before the questions.
  - change: A question asks for the lowest price between two days.
    then: Find both ends by halving, and prepare each list for smallest values of ranges.
  - change: Changes and questions come mixed, and a change can be deleted.
    then: Use a sorted tree for each item in place of the list.
practice:
  name: Time Based Key-Value Store
  url: https://leetcode.com/problems/time-based-key-value-store/
bug:
  hints:
    - In the samples, every item costs something.
    - Can an item be free? What does the program print then?
  broken: 'return prices[low - 1] || "unknown"'
  fixed: 'return prices[low - 1] ?? "unknown"'
  why: The broken line treats the price 0 like a missing price. But the shop can give something away for free, and then the answer has to be 0.
---
A shop writes down every change of a price. The entry has the item, the new price and the day. The price is valid from this day on until the next change of the same item.

Later, customers ask about old bills. Each question is about an item and a day. What did the item cost on that day?

## Input

The first line has `n`, the number of changes, and `q`, the number of questions.

Each of the next `n` lines has a change with the name of the item, its new price and the day. The changes are sorted, and each one is on a later day than the one before.

Each of the next `q` lines has a question with the name of an item and a day.

## Output

For each question, print the price on its own line. If the item had no price on this day, print `unknown`.

## Limits

- `1 ≤ n, q ≤ 100,000`
- each name has from `1` to `10` small letters from `a` to `z`
- each price is from `0` to `1,000,000`
- each day is from `1` to `1,000,000,000`
