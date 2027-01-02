---
title: A song that people forget
level: medium
topic: queues
added: 2027-01-02T09:10:00+06:00
summary: People learn a song, teach it after some days, and forget it later. How many know it on day n?
time: 1
memory: 256
samples: 2
notes:
  - The new singers on the days 1 to 6 are 1, 0, 1, 1, 2 and 3. Nobody has forgotten the song yet, so 8 people know it.
  - On day 2, the first person teaches one more. On day 3, both of them teach, and after that, 4 people know the song.
hints:
  - All people who learn the song on the same day do exactly the same things later. So what is enough to remember for each day?
  - On a given day, who is teaching? These are the people who learned it in some stretch of days. What changes in this stretch from one day to the next one?
  - Keep the number of people who are teaching right now. Each morning, one group joins it and one group leaves it. Which groups are these?
quiz:
  options: [fast-powers, graphs, stacks]
  tell: >-
    Groups come in the order of the days, and they leave in the same order. First in, first out.
thinking:
  limits: >-
    There are up to 200,000 days, and the number of people grows extremely fast. So people can only be counted in groups, and each day must take only a few steps.
  slow: >-
    For each day, add up all groups that are teaching on this day.
  pattern: >-
    The groups that teach form a window over the days. It moves on by one day each time, and only its two ends change.
  build: >-
    Write down for each day how many people learn the song. Keep the number of teachers. On a new day, the group that learned it "wait" days ago begins to teach, so add it. The group that learned it "keep" days ago forgets it, so subtract it. Every teacher teaches one person, so the number of teachers is the number of new singers. At the end, add up the last "keep" groups, because all older ones have forgotten the song.
  corners: >-
    On the day when people forget the song, they do not teach any more. In the first days, there is no group that joins or leaves. If you use remainders, a subtraction can give a negative number. If nobody has forgotten the song at the end, all groups count.
complexity:
  time: O(n)
  space: O(n)
  why: Each group joins once and leaves once.
method:
  name: Window over groups of the same age
  spot:
    - Items arrive in time order
    - Each one is active for a fixed time
    - Only the number of active ones matters
  steps:
    - Group the items by their day.
    - Keep the sum of the active groups.
    - Add the group that becomes active.
    - Subtract the group that is over.
  why: >-
    A person who learns the song on day d teaches on all days from d plus "wait" up to the day before d plus "keep". So on day t, the teachers are those who learned it between day t minus "keep" plus 1 and day t minus "wait". If t grows by 1, both ends of this stretch move by one day. One group is new at the upper end, and one group is gone at the lower end. So the running number is always the exact number of teachers. Each of them teaches exactly one new person, which gives the size of the next group. In the end, a person still knows the song if they learned it less than "keep" days ago, and these are the last groups.
ways:
  - name: Add up the groups each day
    time: O(n²)
    note: Simple and good for testing.
  - name: Running totals
    time: O(n)
    note: Keep the running totals of all groups. Then the teachers are a difference of two totals.
  - name: Running number of teachers
    time: O(n)
    note: Only the groups of the last days are needed, so a queue with a fixed length is enough.
tips:
  - People who do the same things at the same time can be handled as one group.
  - If a window moves by one step, change the sum only at its two ends.
  - With remainders, add the modulus once after each subtraction.
twists:
  - change: Each teacher teaches three people a day.
    then: Multiply the number of teachers by 3 to get the new group.
  - change: The number of days is 1,000,000,000,000, but the song is forgotten after at most 50 days.
    then: Write one day as a table of 50 × 50 numbers, and use fast powers.
  - change: People learn the song again after they have forgotten it.
    then: Nothing changes for the count, as long as each teacher always finds somebody who does not know it.
practice:
  name: Number of People Aware of a Secret
  url: https://leetcode.com/problems/number-of-people-aware-of-a-secret/
bug:
  hints:
    - In the samples, nobody forgets the song before the end.
    - Try 4 days, where people teach from the next day on and forget the song after 2 days. Who is teaching on day 3?
  broken: 'const leaving = 0'
  fixed: 'const leaving = day > keep ? learned[day - keep] : 0'
  why: People who have forgotten the song cannot teach it. The broken line never takes them out, so there are too many teachers.
---
On day 1, one person makes up a song. Nobody else knows it yet.

Each person who knows the song teaches it to one new person every day. But they begin only `w` days after they have learned it, because they have to practise first. And `k` days after they have learned it, they forget it. On this day, they do not teach any more.

For example, take `w = 2` and `k = 4`. A person who learns the song on day 3 teaches it on the days 5 and 6, and has forgotten it on day 7.

There is always somebody who has never heard the song. How many people know it at the end of day `n`?

## Input

The first line has `n`, `w` and `k`.

## Output

The number can be very large. Print its remainder when you divide it by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ w < k ≤ 200,000`
