---
title: Guests in the pier cafe
level: easy
topic: queues
added: 2026-12-31T05:20:00+06:00
summary: Every guest stays in the cafe for the same time. Each time someone comes in, count the people inside.
time: 1
memory: 256
samples: 2
notes:
  - In minute 9, the guests from the minutes 1 and 3 have left. The one from minute 8 is still there.
  - All three come in the same minute, one after the other.
hints:
  - When a new guest comes in, who may have left since the last count?
  - Everyone stays equally long. What does this say about the order in which people leave?
  - The first one in is also the first one out. Keep the guests in a row. Add the new one at the back, and remove those at the front whose time is over. The length of the row is the answer.
quiz:
  options: [stacks, heaps, hashing]
  tell: >-
    Things leave in the same order in which they came. So you only have to look at the oldest one.
thinking:
  limits: >-
    There can be 200,000 guests. If you go through all earlier guests for each new one, this can be 20,000,000,000 checks. Each guest should cost only a few steps.
  slow: >-
    For each new guest, count all earlier ones who came at most w minutes ago. This works for a few thousand guests.
  pattern: >-
    The arrival times are sorted and everyone stays equally long. So the people inside are always the last few who came, without a gap.
  build: >-
    Keep the arrival times in a list and one number that says where the first person still inside stands. For each new guest, add the time at the end. Then move this number on while the person there came more than w minutes ago. The answer is the number of entries from there to the end.
  corners: >-
    A guest who came exactly w minutes ago is just about to stand up and still counts. The new guest counts too, so the answer is never 0. Several guests can come in the same minute.
complexity:
  time: O(n)
  space: O(n)
  why: The number for the first person only moves forward, so all its moves together are at most n.
method:
  name: Queue with a time limit
  spot:
    - Events come in the order of time
    - Only the last stretch of time counts
    - Everything stays equally long
  steps:
    - Add the new event at the back.
    - Remove old events from the front.
    - Read the answer from what is left.
  why: >-
    If some guest has left, then everyone who came before has left too, because they all stay equally long. So the people inside are always the end of the list. After the front was moved for one guest, it is right for this moment. Later, more people may have to go, but nobody comes back. So the front never moves backwards, and no person is checked again after leaving.
ways:
  - name: Check all earlier guests
    time: O(n²)
    note: Two loops. Good for testing.
  - name: Search the first one by halving
    time: O(n log n)
    note: The times are sorted, so the first person inside can be found by binary search. Good if you do not need every moment.
  - name: Queue with a time limit
    time: O(n)
    note: This also works live, when you do not know the later guests yet.
tips:
  - Do not really remove entries at the front of an array in JavaScript, because this can be slow. Move a number on.
  - Say aloud whether the border belongs to the window or not, and test exactly this case.
  - This is how servers limit requests. They keep the times of the last calls and forget the old ones.
twists:
  - change: Everyone stays for a different time.
    then: The first one in is no longer the first one out. Keep the end times in a heap.
  - change: You want to know the largest number of people at the same time.
    then: Keep the largest answer. It is always reached when someone comes in.
  - change: Memory is short, and there are millions of guests in each minute.
    then: Keep one count for each minute in a ring with w + 1 fields.
practice:
  name: Number of Recent Calls
  url: https://leetcode.com/problems/number-of-recent-calls/
bug:
  hints:
    - In the samples, no guest comes exactly w minutes after another one.
    - Someone came w minutes ago. Is this person still inside?
  broken: 'while (times[first] <= time - w) first++'
  fixed: 'while (times[first] < time - w) first++'
  why: The broken line also removes a guest who came exactly w minutes ago. But this person is still in the cafe at this moment.
---
A small cafe stands at the end of a pier. All guests like the view, and each one stays exactly `w` minutes.

Each time a guest comes in, the waiter counts the people in the cafe, together with the new guest. A guest who came exactly `w` minutes ago is still there and counts. A guest who came earlier has left.

Which numbers does the waiter get?

## Input

The first line has `n` and `w`. The second line has `n` numbers, the minutes in which the guests come in. They are sorted. If several guests come in the same minute, they come in one after the other.

## Output

Print the number for each guest, each on its own line.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ w ≤ 1,000,000,000`
- each minute is from `1` to `1,000,000,000`
