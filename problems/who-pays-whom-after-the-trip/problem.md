---
title: Who pays whom after the trip
level: hard
topic: backtracking
added: 2027-01-02T15:20:00+06:00
summary: Friends paid for each other on a trip. What is the smallest number of payments to settle all debts?
time: 1
memory: 256
samples: 2
notes:
  - Friend 2 has to pay 10 in total, and friend 3 has to pay 5. Both pay friend 1, so there are two payments.
  - Friend 2 owes 5 to friend 1, but also gets 5 from friend 3. So friend 3 can pay friend 1 directly, and one payment is enough.
hints:
  - Does it matter who paid for whom on each day? What is the only number that is important for each friend at the end?
  - Take a friend who still has to pay or to get money. With one payment, this friend can be finished completely. Whom should they pay, or who should pay them?
  - Try each possible partner, and go on with the next friend. Which partners make no sense, and when is a partner surely the best one?
quiz:
  options: [greedy, bitmask-dp, network-flow]
  tell: >-
    There are only a few people, and the best partner for each one is not clear. So try a partner, go on, and take the payment back.
thinking:
  limits: >-
    There are at most 12 friends. So we can try different partners, but not blindly. Each payment should finish at least one friend.
  slow: >-
    Split the friends into groups in all possible ways, so that each group can settle its debts alone.
  pattern: >-
    Only the final balance of each friend counts. And there is always a best plan in which the first open friend is finished with a single payment.
  build: >-
    Compute for each friend what they paid for others minus what others paid for them. The sum of all balances is 0. Now go through the friends. If a balance is 0, go to the next friend. Otherwise, choose a later friend with the opposite sign, and move the whole balance over to them. This is one payment, and the first friend is finished. Solve the rest in the same way, and then take the payment back. Keep the smallest number. Skip a partner with the same balance as one that you have tried before. If a partner has exactly the opposite balance, both are finished at once, and no other partner can be better.
  corners: >-
    The same two friends can have paid for each other more than once. A friend with the balance 0 needs no payment, even if they spent a lot. Partners with the same sign would only make things worse. If all balances are 0, the answer is 0.
complexity:
  time: O(n!)
  space: O(n)
  why: This is the worst case. Because of the signs and the skipped partners, it is far less, and with 12 friends it is fast.
method:
  name: Finish one person with each payment
  spot:
    - Only the final balances matter
    - There are very few people
    - Each step should finish somebody
  steps:
    - Compute the balances.
    - Take the first one that is not 0.
    - Try each useful partner.
    - Take the payment back and keep the best.
  why: >-
    Look at a best plan, and draw a line for each payment. In each connected group of friends, the balances add up to 0. A connected group of g friends needs at least g - 1 lines, and g - 1 are always enough, because you can finish one friend with each payment. So a best plan has as many separate groups as possible. Now take the first open friend, who is in some group. In this group, somebody has the opposite sign. Move the whole balance to this person with one payment. The rest of the group has g - 1 friends, its balances still add up to 0, and it needs g - 2 more payments. So the total stays the same. This shows that there is a best plan of the form that the search tries. If a partner has exactly the opposite balance, both form a finished pair. If a best plan has them in two different groups, join what is left of both groups. This costs nothing, so the pair is always a good choice.
ways:
  - name: All ways to make groups
    time: O(3ⁿ)
    note: Find the largest number of groups with the sum 0. The answer is the number of open friends minus this number.
  - name: Try partners
    time: O(n!)
    note: Fast in practice because of the signs and the skipped partners.
  - name: Sets of friends
    time: O(2ⁿ × n)
    note: For each set, keep the largest number of groups with the sum 0. Add the friends one by one, and count a group each time the sum is 0. This works for up to about 20 friends.
tips:
  - First reduce the input to what really matters. Here, a long list of payments becomes a few balances.
  - Let each step of a search finish something, so that the search cannot be deep.
  - Skip choices that look the same as an earlier choice.
twists:
  - change: You want to move as little money as possible, and the number of payments does not matter.
    then: This is easy. The smallest amount is the sum of all positive balances.
  - change: Some friends do not want to pay each other.
    then: Then finishing one friend with each payment may not work any more. The question becomes one about flows with a fixed price for each link.
  - change: There are 1,000 friends.
    then: Nobody knows a fast exact way. Pay between the largest debt and the largest credit again and again, which is good but not always best.
practice:
  name: Optimal Account Balancing
  url: https://leetcode.com/problems/optimal-account-balancing/
bug:
  hints:
    - In the samples, each friend has only one useful partner at each step.
    - Try the balances 5, -4, -2, -3 and 4. Should the first friend really begin with the second one?
  broken: 'for (let other = friend + 1; other < n && best === Infinity; other++) {'
  fixed: 'for (let other = friend + 1; other < n; other++) {'
  why: The first possible partner is not always the best one. The broken loop stops after one partner and never tries the others.
---
On a trip, `n` friends often paid for each other. They wrote down each time. For example, friend 1 paid 10 coins for friend 2. So friend 2 owes 10 coins to friend 1.

After the trip, everybody should get their money back. A payment means that one friend gives any number of coins to another one. It does not have to go to the friend who paid at first. It is only important that everybody is even at the end.

What is the smallest number of payments?

## Input

The first line has `n` and `m`. Then `m` lines follow with `a`, `b` and `c`. Friend `a` paid `c` coins for friend `b`.

## Output

Print the smallest number of payments.

## Limits

- `2 ≤ n ≤ 12`
- `1 ≤ m ≤ 1,000`
- `a` and `b` are different
- `1 ≤ c ≤ 1,000,000`
