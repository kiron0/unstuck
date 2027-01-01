---
title: Wagons in a better order
level: hard
topic: fenwick-trees
added: 2027-01-01T01:23:00+06:00
summary: Swap neighbouring wagons at most k times. Which word comes first in the dictionary?
time: 4
memory: 256
samples: 2
notes:
  - With two swaps, the a moves to the front. Then no swap is left for the others.
  - There are more than enough swaps, so all letters can be sorted.
hints:
  - Which place of the word is the most important one for the order in the dictionary? What is the best letter that you can bring there?
  - To bring a wagon to the front, it has to pass all wagons before it. So take the smallest letter that is near enough. What if this letter is there more than once?
  - After some wagons have moved to the front, the distances are different. Count only the wagons that are still waiting before a place. A Fenwick tree gives this number quickly.
quiz:
  options: [greedy, heaps, segment-trees]
  tell: >-
    Items are taken out one by one, and you need the number of items that are still there before a place. This is a running total that changes.
thinking:
  limits: >-
    There are up to 50,000 wagons, and the swaps can go up to 10,000,000,000. Moving the letters around for real takes n² steps. For each place of the result, there are only 26 letters to check, and each check should take about 16 steps.
  slow: >-
    For each place, look at all wagons that are at most k places away, take the smallest letter, and really move it to the front.
  pattern: >-
    The first place decides the order in the dictionary, so it gets the smallest letter that you can pay for. After that, the rest is the same task again with fewer wagons and fewer swaps. For each letter, only its first waiting wagon is interesting, because it is the cheapest one.
  build: >-
    Make a list of places for each letter, and mark all wagons as waiting in a Fenwick tree. For each place of the result, go through the letters from a to z. For the first waiting wagon of a letter, count the waiting wagons before it. If this is at most k, take this wagon. Subtract the count from k, and remove the wagon from the tree. Then go on with the next place.
  corners: >-
    There is always a wagon that costs nothing, namely the first waiting one. You do not have to use all swaps. The number k can be larger than 32 bits, but no more than about 1,250,000,000 swaps are ever useful.
complexity:
  time: O(26 × n × log n)
  space: O(n)
  why: For each of the n places, at most 26 letters are checked, and each check is one question to the tree.
method:
  name: Best first place, cheapest copy, count who waits
  spot:
    - The first word in the dictionary under a budget
    - Moves cost the number of items that are passed
    - Items leave the row one after another
  steps:
    - Keep the places of each letter in order.
    - Count waiting items with a Fenwick tree.
    - Take the smallest letter that is near enough.
    - Pay, remove it, and repeat.
  why: >-
    A word with a smaller first letter always comes first, no matter what follows. So the first place must get the smallest letter that can be brought there with k swaps. Bringing a wagon to the front takes at least as many swaps as there are wagons before it, and this number is enough. If the letter appears more than once, the first of these wagons is the cheapest one. Any plan with a later one can be changed into a plan with the first one that gives the same word and costs no more, because equal letters never have to pass each other. After the move, the other wagons are still in their old order. So the rest is the same task, with the waiting wagons only. That is why the cost of the next move is the number of waiting wagons before it.
ways:
  - name: Really move the letters
    time: O(n²)
    note: Search in the first k + 1 letters, and cut the best one out. Good for testing.
  - name: Tree with smallest letters
    time: O(n × log n)
    note: A segment tree holds the smallest waiting letter of each stretch and the number of waiting wagons. Then walk down to the wagon with number k.
  - name: One list for each letter
    time: O(26 × n × log n)
    note: Easier to write, because the tree only counts.
tips:
  - In the dictionary order, solve the first place completely before you think about the second one.
  - A Fenwick tree over places can count who is still there. Start with 1 everywhere, and subtract 1 when somebody leaves.
  - When all swaps are used, the rest of the wagons stays in its order. You can stop early there.
twists:
  - change: You may swap any two wagons, and not only neighbours.
    then: Each swap costs the same. Put the smallest later letter in front whenever it is better. If the letter appears more than once, it matters which one you take.
  - change: You must use exactly k swaps.
    then: Use the same plan. If some swaps are left at the end and two letters are equal, swap those two. Without equal letters, only an odd rest forces you to spoil the last two places.
  - change: You only want to know how many swaps a full sorting takes.
    then: Count the pairs that are in the wrong order. A Fenwick tree does this too.
practice:
  name: Minimum Possible Integer After at Most K Adjacent Swaps On Digits
  url: https://leetcode.com/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/
bug:
  hints:
    - In the samples, either only one wagon has to move, or there are more than enough swaps.
    - The train is dcba, and k is 4. The a costs 3 swaps. How many wagons are now before the b?
  broken: 'const cost = Math.max(0, place - word.length)'
  fixed: 'const cost = waiting(place)'
  why: The broken line assumes that all wagons that are already gone stood before this place. But a wagon that came from farther back never stood in the way, so the real cost is higher.
---
A train has `n` wagons, and there is a letter on each of them. If you read them from the front to the back, you get a word.

A railway worker thinks that the word could be nicer. In one move, two neighbouring wagons can be swapped. There is only time for at most `k` moves.

The nicest word is the one that comes first in the dictionary. Find this word.

## Input

The first line has `n` and `k`. The second line has `n` small letters from `a` to `z`, the wagons from the front to the back.

## Output

Print the word that comes first in the dictionary among all words that can be made with at most `k` swaps.

## Limits

- `1 ≤ n ≤ 50,000`
- `0 ≤ k ≤ 10,000,000,000`
