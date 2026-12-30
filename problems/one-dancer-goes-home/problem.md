---
title: One dancer goes home
level: easy
topic: linked-lists
added: 2026-12-30T17:30:00+06:00
summary: Dancers stand in a line, and each one knows only who is behind. Take out the one at place k counted from the back.
time: 1
memory: 256
samples: 2
notes:
  - The line is 3, 1, 5, 2, 4. The second one from the back is dancer 2.
  - The line is 2, 1, 3. The last one goes home, so nobody stands behind dancer 1 any more.
hints:
  - You could walk the line once to count the dancers, and then walk again. Where would you have to stop the second time?
  - To take a dancer out, you must reach the one in front of them. Only this one's note about who is behind has to change.
  - Send two walkers through the line. The first one starts k places earlier. When the first one stands at the end, where is the second one?
quiz:
  options: [binary-search, stacks, prefix-sums]
  tell: >-
    Each dancer only knows the next one. So you can only follow the line from the front, and removing someone means changing one of these links.
thinking:
  limits: >-
    There are up to 200,000 dancers. Walking the line a few times is fine. Walking to the end again for each dancer is not.
  slow: >-
    Write the whole line down in a list, remove the right place and print the rest. This works, but it needs a second copy of the line.
  pattern: >-
    You know the place only from the back, but you can only walk from the front. A fixed distance between two walkers turns the one into the other.
  build: >-
    Put an extra place 0 in front of the line, whose next dancer is the first one. Let one walker go k steps from there. Then move both walkers together until the first one stands on the last dancer. Now the second walker stands just in front of the dancer who leaves. Join this place with the one after the dancer. Then print the line, starting from the place after 0.
  corners: >-
    If k equals n, the first dancer leaves. The extra place makes this case the same as all others. If k is 1, the last one leaves, and the one before becomes the end of the line.
complexity:
  time: O(n)
  space: O(1)
  why: Both walkers pass each dancer at most once, and besides the links, only a few numbers are stored.
method:
  name: Two walkers with a fixed gap
  spot:
    - A chain that can only be followed forwards
    - A place is given from the end
    - The length is not known at first
  steps:
    - Add an extra place in front of the chain.
    - Send the first walker k steps ahead.
    - Move both until the first one is at the end.
    - Change the link of the place where the second one stands.
  why: >-
    Number the places from 0 for the extra one up to n for the last dancer. The first walker starts at place k and stops at place n, so it makes n - k steps. The second walker makes the same steps from place 0 and stops at place n - k. The next dancer has the place n - k + 1, and there are exactly k dancers from there to the end, including this one. So this is the dancer who has to leave.
ways:
  - name: Copy the line into a list
    time: O(n)
    note: Simple, but it needs memory for all dancers.
  - name: Count first, then walk again
    time: O(n)
    note: Two walks and no extra memory. Remove the dancer after place n - k.
  - name: Two walkers with a gap
    time: O(n)
    note: One walk is enough, even if the line comes piece by piece.
tips:
  - An extra place in front of a chain removes most special cases with the first item.
  - Draw a chain with three items and mark where each walker stands after every step. Mistakes by one place show up at once.
  - Test with k = 1 and with k = n first. These two cases break most solutions.
twists:
  - change: Take out the dancer in the middle.
    then: Let the first walker make two steps while the second one makes one.
  - change: Move the last k dancers to the front.
    then: Find the same place with two walkers, cut the line there, and join the old end with the old front.
  - change: Take out several places counted from the back.
    then: Count the dancers once, turn each place into one from the front, and remove all in a single second walk.
practice:
  name: Remove Nth Node From End of List
  url: https://leetcode.com/problems/remove-nth-node-from-end-of-list/
bug:
  hints:
    - In the samples, the first dancer always stays.
    - Suppose that there are three dancers and k is 3. Who is the first one in the line afterwards?
  broken: for (let dancer = first; dancer; dancer = next[dancer]) rest.push(dancer)
  fixed: for (let dancer = next[0]; dancer; dancer = next[dancer]) rest.push(dancer)
  why: The broken line always begins with the old first dancer. If exactly this one goes home, the line has a new front. The extra place 0 always knows who the first one is.
---
At a dance school, `n` dancers with the numbers 1 to `n` stand in one long line. It is dark, so each dancer only knows who stands directly behind.

The teacher has too many dancers for the next song. The dancer who stands at place `k`, counted from the back of the line, goes home. The last dancer has the place 1. All others stay in the same order, and the gap closes.

Who goes home, and how does the line look afterwards?

## Input

The first line has `n`, the number of the first dancer in the line, and `k`. The second line has `n` numbers. The number at position `i` is the dancer directly behind dancer `i`, or `0` if nobody stands there.

## Output

Print the number of the dancer who goes home on the first line. On the second line, print the remaining dancers from the front to the back.

## Limits

- `2 ≤ n ≤ 200,000`
- `1 ≤ k ≤ n`
- all dancers stand in the line

Try to do it with a single walk along the line.
