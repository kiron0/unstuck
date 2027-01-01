---
title: Passes for days in a row
level: medium
topic: greedy
added: 2027-01-02T01:12:00+06:00
summary: Each guest wants tickets for k days in a row. Can you hand out all tickets, and when does each guest begin?
time: 1
memory: 256
samples: 2
notes:
  - One guest gets the days 2, 3 and 4, and another one gets the days 3, 4 and 5.
  - Somebody must take the ticket for day 1, and this guest also needs day 2. But there is no ticket for day 2.
hints:
  - Look at the earliest day with a ticket. Which days must the guest with this ticket get?
  - So the first guest is fixed. After this guest has the tickets, the same question comes again with fewer tickets. What if there are several tickets for the earliest day?
  - Count the tickets for each day. Take the days in order. If there are c tickets left for a day, exactly c guests begin there. Take c tickets away from each of the next k days.
quiz:
  options: [hashing, backtracking, dynamic-programming]
  tell: >-
    The smallest item can only be used in one way. So its group is fixed, and there is never a real choice.
thinking:
  limits: >-
    There are up to 200,000 tickets, and the days go up to 1,000,000,000. So the days must be stored in a map or sorted. Each ticket may be touched only a few times.
  slow: >-
    Take any ticket, try all k groups that could hold it, and go on with the rest.
  pattern: >-
    The earliest ticket cannot be in the middle of a group, because then an earlier day would be needed. So it is always the first day of its guest.
  build: >-
    Count the tickets for each day, and sort the different days. For each day with c tickets left, let c guests begin there. For this day and the k - 1 days after it, check that at least c tickets are left, and take away c. If a day has too few tickets, the answer is no.
  corners: >-
    If the number of tickets is not divisible by k, it cannot work, and the method finds this by itself. With k = 1, each ticket is a group of its own. There can be many tickets for the same day. A gap between two days ends all groups before it.
complexity:
  time: O(n × log(n))
  space: O(n)
  why: Sorting takes this time. After that, each step takes away at least one ticket, or the work ends.
method:
  name: The smallest item has no choice
  spot:
    - Items must be split into groups with a fixed form
    - All items must be used
    - The extreme item fits in only one way
  steps:
    - Count equal items.
    - Take the smallest item that is left.
    - Form the only group that it can be in.
    - Stop if something is missing.
  why: >-
    Look at the earliest day with tickets, and suppose that c tickets are left for it. Each of them goes to some guest. This guest cannot begin earlier, because there are no earlier tickets. So the guest begins on this day and needs the next k - 1 days too. This holds for all c tickets, so exactly c guests begin here, and each of the k days loses c tickets. There was no choice at all. So if a day has too few tickets, no solution exists. Otherwise, the rest is the same question with fewer tickets. In the end, the beginnings are not just possible, they are the only ones.
ways:
  - name: Try all groups
    time: far too much
    note: For a few tickets. Good for testing.
  - name: Take one guest at a time
    time: O(n × log(n))
    note: Use a sorted map or a heap, and always take the earliest day out. This is simple, and each ticket is handled on its own.
  - name: Take all equal guests at once
    time: O(n × log(n))
    note: Count the tickets for each day, and handle all guests with the same first day together.
tips:
  - Look for the item that has the fewest choices. The smallest or the largest one is often fixed.
  - Count equal items and handle them together.
  - If every step is forced, you do not have to try anything. And the answer is the only one.
twists:
  - change: Each guest needs at least k days in a row, and more is fine.
    then: Now there is a choice. Give a new ticket to a guest with too few days first.
  - change: The days go around in a year, so day 1 follows day 365.
    then: There is no earliest day any more. Find a day where the number of tickets grows, and begin there.
  - change: The days of a guest must have a gap of g between them.
    then: The same argument works. The earliest ticket needs the days d, d + g, d + 2g and so on.
practice:
  name: Hand of Straights
  url: https://leetcode.com/problems/hand-of-straights/
bug:
  hints:
    - In the samples, a day has either enough tickets or none at all.
    - Try k = 2 with the days 1, 1, 2, 3, 4 and 4. How many guests begin on day 1, and how many tickets are there for day 2?
  broken: 'if (have === 0) return "none"'
  fixed: 'if (have < guests) return "none"'
  why: If two guests begin on a day, each of the next days needs two tickets. The broken line is happy with one.
---
For a festival there are `n` tickets. Each ticket is for one day. You want to hand out all tickets, and no ticket may be left over.

Each guest wants to come on exactly `k` days in a row, so each guest gets one ticket for each of these days. There can be as many guests as you like, and several guests can come on the same day if there are enough tickets.

Is this possible? If so, on which days do the guests begin?

## Input

The first line has `n` and `k`. The second line has `n` numbers, the days of the tickets in any order.

## Output

Print the first day of each guest, from early to late. If several guests begin on the same day, print this day several times. If it is impossible, print `none`.

If it is possible, there is only one answer.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- the days are from `1` to `1,000,000,000`
