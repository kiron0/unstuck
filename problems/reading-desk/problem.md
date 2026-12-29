---
title: Reading desk
level: medium
topic: linked-lists
added: 2026-12-29T09:18:00+06:00
summary: A desk has room for only a few books. When a new one comes, the book that was not used for the longest time goes back.
time: 2
memory: 256
samples: 2
notes:
  - When book 4 is needed, the desk is full. The books 3 and 1 have both been used after book 2, so book 2 goes back.
  - There is only one place. Each new book sends the last one back.
hints:
  - Think of a list with the books on the desk, from the one that has waited the longest to the one that was used last. What happens to this list with each request?
  - The book that is needed moves to the end of the list. If it is new and the desk is full, the first one leaves. Finding a book in the list and taking it out of the middle must both be fast.
  - A map leads from each book to its place in the list. If each book also knows the book before it and the one after it, you can take it out by connecting these two.
quiz:
  options: [greedy, binary-search, two-pointers]
  tell: >-
    Items move from the middle of an order to its end all the time. With links to both neighbours, such a move takes only a few steps.
thinking:
  limits: >-
    200,000 requests, and the desk can have 200,000 places. If you go through the desk for each request, that is up to 40 billion steps.
  slow: >-
    Store for each book when it was used last. When a book has to leave, go through all books on the desk and find the oldest time.
  pattern: >-
    You never need the exact times, only the order. And the order changes in a very simple way. One book goes to the end, and everything else stays as it is. In an array, closing the gap is expensive. In a linked list, it is not.
  build: >-
    Keep two arrays with the previous and the next book, and two fixed ends. For each request, look in the map. If the book is on the desk, take it out of the list by connecting its neighbours. If it is not and the desk is full, take out the first book of the list. Then put the needed book in front of the fixed end.
  corners: >-
    A book that is already on the desk must move to the end too, because it has just been used. A book that went back can come again later, so remember that it is no longer on the desk. With fixed ends, an empty list and a list with one book need no special case.
complexity:
  time: O(n)
  space: O(n)
  why: Each request changes only a few links and looks into a map once or twice.
method:
  name: Map and linked list together
  spot:
    - Items are ordered by their last use
    - Any item can suddenly become the newest
    - The oldest item has to leave when there is no room
  steps:
    - Keep the items in a list with links in both directions.
    - Let a map lead from each item to its node.
    - On each use, take the node out and put it at the end.
    - When there is no room, remove the first node and its entry.
  why: >-
    The list is always sorted by the time of the last use. This is true for an empty list. A used book gets the newest time and goes to the end, and all others keep their order. So it stays true after each request, and the first book is always the one that has waited the longest. No times have to be compared at all.
ways:
  - name: Search for the oldest time
    time: O(n × k)
    note: Fine for a desk with up to about 100 places.
  - name: A sorted set with the times of the last use
    time: O(n log k)
    note: Remove the old time of a book and insert the new one. Easy in C++.
  - name: A map and a linked list
    time: O(n)
    note: The usual way, and a very common question in interviews.
  - name: A map that keeps the order of insertion
    time: O(n)
    note: In TypeScript, delete a key and set it again, and it goes to the end. In Python, use an ordered dictionary.
tips:
  - Write two small functions, one that takes a node out and one that puts it at the end. Everything else is built from these.
  - Two fixed nodes at the ends save you from checking for missing neighbours.
  - The map and the list must always say the same. Change both in the same place of your program.
twists:
  - change: The book that was used the least often goes back
    then: Keep one list for each number of uses, and remember the smallest number that has a book.
  - change: A book also goes back if it was not used for one hour
    then: Store the time in the node, and clean the list from the front before each request.
  - change: The requests are known in advance, and few books should go back
    then: Send back the book that is needed again the latest. This needs a heap with the next times.
practice:
  name: LRU Cache
  url: https://leetcode.com/problems/lru-cache/
bug:
  hints:
    - In the samples, a book that is used again would not have been the next one to leave, or it is alone.
    - A book on the desk is used again. Does its place in the order change?
  broken: 'if (here[node]) continue'
  fixed: 'if (here[node]) link(previous[node], next[node])'
  why: The broken line does nothing when the book is already on the desk. But it has just been used, so it must become the newest one. Otherwise it goes back too early.
---
A student works at a desk that has room for `k` books. At first, the desk is empty. During the day, the student needs a book `n` times, one after another.

If the book is on the desk, nothing has to be moved. If it is not, the student fetches it from the shelf. If the desk is full, one book has to go back to the shelf first. This is always the one that has not been needed for the longest time.

For each request, say which book goes back.

## Input

The first line has `n` and `k`. The second line has the number of the needed book for each request.

## Output

Print one line for each request. Print the number of the book that goes back, or `0` if no book has to leave.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ k ≤ 200,000`
- Every book number is between `1` and `1,000,000,000`
