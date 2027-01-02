---
title: One block for each genre
level: hard
topic: bitmask-dp
added: 2027-01-02T18:14:00+06:00
summary: Choose songs from a list, so that songs of the same genre stand together. In how many ways?
time: 1
memory: 256
samples: 2
notes:
  - There are 3 single songs and 3 pairs. All three songs together are not allowed, because genre 1 would come back after genre 2.
  - Every choice is fine, so there are 2 × 2 × 2 - 1 = 7 ways.
hints:
  - Go through the songs one by one. If you have chosen some songs already, what do you have to know about them to judge the next song?
  - It is enough to know which genres were used and which genre was the last one. How many such states are there?
  - A song of genre g is taken. What did the state look like before, if g is new? And if g is not new?
quiz:
  options: [dynamic-programming, backtracking, hashing]
  tell: >-
    There are only 10 kinds, and the past matters only as the set of kinds that were used, together with the last one.
thinking:
  limits: >-
    With 1,000 songs, there are far too many choices. But with 10 genres, there are only 1,024 sets of genres and at most 10 last genres for each set.
  slow: >-
    Try each choice of songs and look if a genre comes back later.
  pattern: >-
    Two choices with the same used genres and the same last genre have the same future. So count them together.
  build: >-
    For each genre g and each set of genres, keep the number of choices that use exactly this set and end with g. Also keep the sum over all last genres for each set, and count the empty choice once for the empty set. Now take a song of genre g. For each set with g in it, there are new choices that end with this song. Either the choice before already ended with g and had the same set, or g is new, and the choice before had the set without g and any last genre. Add both numbers to the count for g and to the sum for the set. At the end, add up all sums except the one for the empty set.
  corners: >-
    The empty choice does not count as a way, but it is needed to begin. Two songs of the same genre are different songs. The genres are numbered from 1, but places in a set are counted from 0. Take the remainder after each addition.
complexity:
  time: O(n × 2ᵏ)
  space: O(k × 2ᵏ)
  why: Here k is the number of genres, which is 10. Each song changes only the sets that hold its genre.
method:
  name: Used set and last item
  spot:
    - Few kinds, many items
    - Each kind may appear in one block only
    - Count choices in a fixed order
  steps:
    - Describe the past by set and last kind.
    - Go through the items once.
    - Continue the block, or begin a new one.
    - Keep a sum for each set.
  why: >-
    Look at a good choice, and at its last song with genre g. Take this song away. What is left is a good choice too, or nothing at all. If it also ends with g, its set is the same. If not, then g is not in it, because otherwise g would have two blocks. So its set is the old one without g. These are exactly the two cases that the method adds. The other way round, adding the song in these two cases never breaks the rule. Each good choice is counted exactly once, at the time when its last song is the present one. The song leaves all older choices as they are, and this is why the new number is added to the old one and does not replace it. Sets without g are not changed by this song, so the order of the sets does not matter.
ways:
  - name: All choices
    time: O(2ⁿ × n)
    note: Good for testing with up to 15 songs.
  - name: Set and last genre
    time: O(n × 2ᵏ × k)
    note: Without the stored sums, you add over all last genres each time.
  - name: With a sum for each set
    time: O(n × 2ᵏ)
    note: About 512 small steps for each song.
tips:
  - Ask what the next step needs to know about the past. Everything else can be forgotten.
  - If you add the same row of numbers again and again, store its sum.
  - A set of up to 20 kinds fits into one whole number.
twists:
  - change: A genre may come back, but only once.
    then: Then each genre has three states, which are unused, used in one block and used in two. Use numbers with base 3 in place of a set.
  - change: Each song has a length, and you want the longest good choice.
    then: Keep the largest total in place of the number of choices, and take the larger one in place of the sum.
  - change: There are 1,000 genres.
    then: Sets are not possible any more. With so many kinds, no fast exact way is known for this count.
practice:
  name: Chain Contestant
  url: https://atcoder.jp/contests/abc215/tasks/abc215_e
bug:
  hints:
    - In the samples, only small genre numbers are used.
    - Take two songs of genre 10. Which binary place belongs to genre 10, and how many places does a set have?
  broken: 'const bit = 1 << genre'
  fixed: 'const bit = 1 << (genre - 1)'
  why: The places in a set are counted from 0 to 9. With the broken line, genre 10 gets place 10, which no set has, so its songs are never counted.
---
On a long list, there are `n` songs in a fixed order, and each one belongs to one of 10 genres. For a party, you choose some of them, at least one. The chosen songs are played in the order of the list.

You do not want to jump back to a genre. So in the chosen songs, all songs of the same genre must come directly one after the other.

In how many ways can you choose the songs? Two ways are different if at least one song of the list is chosen in only one of them. Print the remainder of this number after dividing by 998,244,353.

## Input

The first line has `n`. The second line has `n` numbers, the genres of the songs in their order.

## Output

Print the number of ways, as a remainder after dividing by 998,244,353.

## Limits

- `1 ≤ n ≤ 1,000`
- the genres are numbers from `1` to `10`
