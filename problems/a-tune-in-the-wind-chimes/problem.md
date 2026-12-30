---
title: A tune in the wind chimes
level: medium
topic: two-pointers
added: 2026-12-30T10:20:00+06:00
summary: The wind plays random notes. Find the shortest part of the recording that holds the notes of a tune in the right order.
time: 2
memory: 256
samples: 2
notes:
  - Notes 7 to 10 are c, d, e and g, so the tune is there with one other note between. Notes 12 to 15 are just as short, but they come later.
  - After c and e, no g follows, so the tune is never complete.
hints:
  - Start at the first note and look for the notes of the tune one after another. Where is the tune complete for the first time? Is this part already as short as it can be?
  - The end is fixed now, but the start may be too early. Walk back from the end and look for the notes of the tune from last to first. This gives the latest possible start.
  - Now you have the shortest part for this end. The next part must start later, so go on right behind this start and not behind the end, because two parts can overlap.
quiz:
  options: [heaps, trees, number-theory]
  tell: >-
    You look for a short stretch in a row, and both its start and its end only ever move to the right.
thinking:
  limits: >-
    The recording has up to 100,000 notes and the tune up to 100. So about n × m steps are fine, which is 10 million.
  slow: >-
    From each start, look for the notes of the tune one after another. If the notes are far apart, each start walks through most of the recording, and that takes n × n steps.
  pattern: >-
    For a start, the best end is the first place where the tune is complete. For this end, there is a best start as well. So two fingers can find both, one by walking forwards and one by walking back.
  build: >-
    Walk forwards and move on in the tune at each note that fits. When the tune is complete, walk back from there until all its notes were found from last to first. Compare the length of this part with the best one. Then start again one note behind its start. Stop when the walk forwards reaches the end of the recording.
  corners: >-
    If two parts are equally short, the first one counts, so replace the best one only if the new one is really shorter. The tune can have the same note many times. It can also be longer than the recording.
complexity:
  time: O(n × m)
  space: O(1)
  why: Each note lies in at most m + 1 of the parts that are found, and each part is walked through twice.
method:
  name: Forwards for the end, back for the start
  spot:
    - Some things must appear in a given order
    - Other things may stand between them
    - The shortest stretch is asked
  steps:
    - Walk forwards until everything has appeared.
    - Walk back to find the latest start for this end.
    - Compare the length.
    - Go on right behind this start.
  why: >-
    The walk forwards gives the first end that is possible, and the walk back gives the latest start for it. So no part with this end is shorter. Each other part that starts at or before this start ends at this end or later, so it is not shorter either. That is why the search can go on behind it. For the time, look at one note and all parts that contain it. In each of them, a different number of tune notes is found up to there. If two parts had the same number, you could take the start of the later one and the end of the earlier one, and the start of the earlier one would not be the latest. So there are at most m + 1 such parts.
ways:
  - name: Search from each start
    time: O(n²)
    note: Fine for a few thousand notes.
  - name: Forwards and back
    time: O(n × m)
    note: Needs no memory at all, and is very fast for normal recordings.
  - name: Latest start for each beginning
    time: O(n × m)
    note: For each beginning of the tune, keep the latest start from which it can be heard. Each new note updates these starts from the longest beginning to the shortest.
tips:
  - Do not mix this up with the shortest stretch that has all letters in any order. There, you count letters. Here, the order matters.
  - Check your loop with a tune that starts and ends with the same note, because then two parts can share a note.
  - If many tunes are asked for the same recording, make a table with the next place of each note behind each position.
twists:
  - change: The notes of the tune may come in any order.
    then: Count the notes in a window, make it longer until all are there, and then shorter from the left.
  - change: You want to know how many times the tune can be heard one after another.
    then: Walk forwards only. After each full tune, start again behind its end.
  - change: No more than two other notes may stand between two notes of the tune.
    then: The first fitting note is not always right any more. Keep for each beginning of the tune all recent places where it can end.
practice:
  name: Minimum Window Subsequence
  url: https://leetcode.com/problems/minimum-window-subsequence/
bug:
  hints:
    - In the samples, no two parts with the tune share a note.
    - The recording is abcaba and the tune is aba. Which note is the end of one part and the start of the next?
  broken: 'from = last + 1'
  fixed: 'from = first + 1'
  why: The broken line goes on behind the end of the part, so it misses parts that overlap with it.
---
Wind chimes hang on a balcony. The wind plays their notes in a random order, and you have recorded it for a while. Each note is written as a small letter.

You know a short tune. Somewhere in the recording, its notes may appear in the right order, perhaps with other notes between them. You want to cut out the shortest part of the recording in which the tune can be heard like this.

Where does this part start, and where does it end?

## Input

The first line has the `n` notes of the recording. The second line has the `m` notes of the tune.

## Output

Print the numbers of the first and the last note of the shortest part, counted from `1`. If there are several, take the one that starts first. If the tune is never complete, print `none`.

## Limits

- `1 ≤ n ≤ 100,000`
- `1 ≤ m ≤ 100`
- all notes are small letters from `a` to `z`
