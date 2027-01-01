---
title: Two strips, one cut
level: medium
topic: two-pointers
added: 2027-01-02T04:18:00+06:00
summary: Cut two strips at the same place and swap the ends. How many of the new strips read the same both ways?
time: 1
memory: 256
samples: 2
notes:
  - After the cut behind letter 1, "a" and "ccba" give "accba", which is no mirror. After the cut behind letter 2, "ab" and "cba" give "abcba". After the cut behind letter 3, "abx" and "ba" give "abxba". These are the only two.
  - No new strip reads the same both ways, because the first letter of one strip is never the last letter of the other one.
hints:
  - Look at the strip with the beginning of A and the end of B. Which letters come from A, and which ones from B, if the cut is in the first half? Which pairs of letters have to be equal?
  - The outer pairs have one letter from A and one from B. The inner pairs have both letters from the same strip. Until where can the outer part go? And from where on is the inner part fine?
  - Both answers are just one number each. Walk from the outside to the inside for the first one, and from the middle to the outside for the second one. Then all good cuts lie between these two numbers.
quiz:
  options: [strings, hashing, prefix-sums]
  tell: >-
    Letters from both ends are compared, and one finger moves to the right while the other one moves to the left. Each walk goes over the strip once.
thinking:
  limits: >-
    The strips have up to 200,000 letters. There are about as many cuts, and checking each new strip takes as many steps again. This is too much.
  slow: >-
    Cut at each place, build both new strips, and compare each one with itself read backwards.
  pattern: >-
    In a mirror, letter i from the left is equal to letter i from the right. The cut only decides which strip these letters come from. So two numbers tell which cuts are good.
  build: >-
    Take the new strip with the beginning of A and the end of B. Count how many pairs match from the outside, when the left letter is from A and the right one is from B. Then find the inner mirror of each strip. Start in the middle of the strip, and go outwards as long as both letters are equal. If the cut is in the first half, the inner letters are from B. So the cut must be at or after the start of the inner mirror of B, and not after the last matching pair. If it is in the second half, count from the right end, and use the inner mirror of A. Do all of this again with A and B swapped.
  corners: >-
    There must be at least one letter on each side of the cut. If the length is even, the cut in the middle belongs to only one of the two halves, or else it is counted twice. If it is odd, the letter in the middle can be anything. An interval can be empty, and then it counts as 0 and not as a negative number.
complexity:
  time: O(n)
  space: O(n)
  why: Each of the walks goes over a strip once.
method:
  name: Outer pairs and inner mirror
  spot:
    - A text from two parts should read the same both ways
    - Both texts have the same length
    - All cuts are asked at once
  steps:
    - Look at which part each letter comes from.
    - Walk inwards for the mixed pairs.
    - Walk outwards for the pairs from one strip.
    - Count the cuts between both limits.
  why: >-
    Let the cut be after i letters, and let i be at most half of the length. The first i letters are from A, and their partners are the last i letters, which are from B. All other pairs lie between them, and both of their letters are from B. So the new strip is a mirror exactly if the first i mixed pairs match, and the letters i + 1 to n - i of B are a mirror. If the first i mixed pairs match, all smaller cuts have this too. And if the inner part is a mirror, all smaller inner parts with the same middle are mirrors too. So the first condition gives a largest i, and the second one gives a smallest i. All cuts between them are good, and no other ones. The second half works in the same way, seen from the other end.
ways:
  - name: Build every strip
    time: O(n²)
    note: Good for testing with short strips.
  - name: Hash values from both sides
    time: O(n)
    note: Compare each new strip with its mirror by their hash values. This works, but equal hash values can be a coincidence.
  - name: Two limits for the cut
    time: O(n)
    note: Only simple loops and no tricks.
tips:
  - For a mirror, think in pairs from the outside to the inside. Then ask where each letter of a pair comes from.
  - If a condition stays true for smaller values, one number describes it. Two such conditions give an interval.
  - When you split at the middle, decide to which side the middle itself belongs.
twists:
  - change: You only want to know if there is at least one mirror.
    then: Walk inwards with mixed pairs until they differ. Then check if the rest of one of the two strips is a mirror.
  - change: The two strips can be cut at different places.
    then: This is another question. Try both strips for the longer part, and use the inner mirrors around every middle.
  - change: One letter may be changed afterwards.
    then: Allow one pair that does not match, either outside or inside, and compute both limits twice.
practice:
  name: Split Two Strings to Make Palindrome
  url: https://leetcode.com/problems/split-two-strings-to-make-palindrome/
bug:
  hints:
    - In the samples, no cut exactly in the middle is counted twice.
    - Try the strips "ab" and "ba". There is only one cut. How many new strips can there be at most?
  broken: 'const fromRight = Math.min(same, Math.floor(n / 2)) - Math.max(1, core(front)) + 1'
  fixed: 'const fromRight = Math.min(same, Math.ceil(n / 2) - 1) - Math.max(1, core(front)) + 1'
  why: If the length is even, the cut in the middle is already counted from the left. The broken line counts it again from the right.
---
You have two paper strips, A and B, with `n` letters each. They lie one below the other, and with one cut you go through both of them at the same place. At least one letter stays on each side of the cut.

Then you swap the right parts. This gives two new strips. One has the beginning of A and the end of B, and the other one has the beginning of B and the end of A. The letters keep their order.

Do this in your mind for each of the `n - 1` places where you can cut. This gives `2 × (n - 1)` new strips. How many of them read the same from left to right and from right to left?

## Input

The first line has `n`. The second line has strip A. The third line has strip B.

## Output

Print the number of new strips that read the same both ways.

## Limits

- `2 ≤ n ≤ 200,000`
- only the letters `a` to `z` are used
