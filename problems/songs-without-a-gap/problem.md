---
title: Songs without a gap
level: hard
topic: matching
added: 2026-12-30T22:30:00+06:00
summary: Each village sends one musician, and the songs are played from number 1 on. How far do they get as musicians leave?
time: 2
memory: 256
samples: 2
notes:
  - Without musician 4, musician 2 plays song 1 and musician 3 plays song 2. When musician 2 has left too, the musicians 1 and 3 are from the same village, so only song 1 is played.
  - When musician 2 leaves, nobody can play song 1.
hints:
  - Take a single evening. Each song needs one musician, and each village is used at most once. What kind of pairs are these?
  - If a new song only finds villages that are already taken, perhaps another song can move to a different village. Follow these moves until you find a free village.
  - Musicians who leave destroy pairs, and that is hard to repair. What happens if you look at the evenings from the last one to the first one?
quiz:
  options: [greedy, union-find, binary-search]
  tell: >-
    Songs and villages form pairs, and each one can be used only once. One pair may have to move to make room for another one.
thinking:
  limits: >-
    There are up to 5,000 musicians and 5,000 evenings. If you find all pairs again for each evening, it can take 5,000 × 5,000 × 5,000 steps. The pairs must be kept from one evening to the next.
  slow: >-
    For each evening, begin with no pairs and add song after song. This is right, but it does the same work again and again.
  pattern: >-
    From the last evening to the first one, musicians only come back. So all pairs stay valid, and the number of songs can only grow.
  build: >-
    Begin with the musicians who are still there after the last evening. Before each answer, try to add the next song, as long as this works. To add a song, search from it over all villages that can play it. If a village is taken, go on with the song that it plays now. When you reach a free village, move all songs along this chain. Store the answer, bring back the musician who left on this evening, and go one evening back.
  corners: >-
    One musician who comes back can make several more songs possible, so try again after each success. Two musicians of a village can know the same song. If nobody knows song 1, the answer is 0, even if all other songs are known.
complexity:
  time: O((n + d) × n)
  space: O(n + m)
  why: There is one failed search for each evening and one successful search for each song. Each search looks at each musician at most once.
method:
  name: Backwards in time with growing pairs
  spot:
    - Things are removed one after another
    - Pairs have to be found after each step
    - Adding is easy to follow, removing is not
  steps:
    - Remove everything that will ever be removed.
    - Go through the steps from the last to the first.
    - Extend the pairs as far as possible and note the answer.
    - Put the removed item back.
  why: >-
    A search that begins at a new song finds a free village whenever the songs so far and the new one can all be played. This is the well known rule for pairs, that a better solution always shows up as a chain of moves. If the search fails, no other choice of pairs helps either. When a musician comes back, no old pair is harmed, so all songs so far can still be played. So the answer never gets smaller on the way back, and it is enough to try the next song. After each evening, the first song that fails shows that the answer cannot be larger.
ways:
  - name: Search all choices for each evening
    time: O(d × 2ᵐ × n)
    note: Only for a few villages. Good for testing.
  - name: New pairs for each evening
    time: O(d × n²)
    note: Right, but too slow for the limits.
  - name: Backwards with old pairs
    time: O((n + d) × n)
    note: Each success is paid for once, because it stays.
tips:
  - When things only disappear and all questions are known, read them from the end. Then things only appear.
  - Write the search with a list and not with calls. A chain can be thousands of steps long, and deep calls can crash.
  - For each village, note from which song you reached it. With this, you can move the whole chain from the end to the start.
twists:
  - change: Each village can send up to two musicians.
    then: Let each village appear twice in the pairs, or give it a counter with the limit 2.
  - change: The band wants as many songs as possible, and gaps are fine.
    then: Try to add every song and not only the next one. A song that fails now may work on an earlier evening.
  - change: New musicians also arrive between the evenings.
    then: The way back then has removals as well. After each removal, one pair may break, and one new search repairs it.
practice:
  name: Maximize Mex
  url: https://codeforces.com/problemset/problem/1139/E
bug:
  hints:
    - In the samples, each musician who comes back makes at most one more song possible.
    - Three musicians from three villages know the songs 1, 2 and 3. Musician 3 leaves. How many songs must be added before the first answer?
  broken: 'if (extend(songs + 1)) songs++'
  fixed: 'while (extend(songs + 1)) songs++'
  why: The broken line adds only one song for each evening. But at the start, and also after a musician comes back, several songs can become possible at once. So the answer stays too small.
---
At a folk festival, there are `n` musicians from `m` villages. Each musician knows exactly one song, and the songs have numbers.

Every evening, there is a concert. For each concert, a village can send at most one of its musicians. The band plays song 1, then song 2, then song 3 and so on. For each song, one of the chosen musicians must know it. The concert ends before the first song that nobody can play. The band chooses the musicians so that the concert has as many songs as possible.

Before each of the `d` evenings, one musician goes home and does not come back. How many songs are played on each evening?

## Input

The first line has `n`, `m` and `d`. Each of the next `n` lines describes a musician with two numbers, the song and the village. The last line has `d` different numbers, the musicians who go home before the evenings 1 to `d`. The musicians have the numbers 1 to `n` in the order of the input.

## Output

Print `d` numbers, how many songs are played on each evening.

## Limits

- `1 ≤ m ≤ n ≤ 5,000`
- `1 ≤ d ≤ n`
- each song is from `1` to `5,000`
