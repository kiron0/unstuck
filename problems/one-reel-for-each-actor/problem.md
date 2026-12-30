---
title: One reel for each actor
level: easy
topic: greedy
added: 2026-12-30T09:20:00+06:00
summary: Cut a film into as many reels as possible, so that no actor appears in two of them. How long is each reel?
time: 1
memory: 256
samples: 2
notes:
  - The first reel is "abcba", because the actor a is in its first and its last scene. Then come "dd" and "e".
  - The only actor is in all scenes, so the film cannot be cut.
hints:
  - Look at the actor in the first scene. How far must the first reel go at least?
  - It must reach the last scene of this actor. But on the way there, you meet other actors. What do they want?
  - Each of them wants the reel to go on to their own last scene. So keep the farthest of these places. When you arrive there, nobody in this reel appears later, and you can cut.
quiz:
  options: [fast-powers, segment-trees, matching]
  tell: >-
    You want as many pieces as possible, and each one should end as early as the rule allows. An early cut never hurts what comes later.
thinking:
  limits: >-
    There are up to 200,000 scenes. Searching the rest of the film at each scene takes up to 20 billion steps.
  slow: >-
    After each scene, look at all actors in the reel so far, and search for them in all later scenes. If none of them appears again, cut.
  pattern: >-
    For each actor, only the last scene matters. If you know these places before, each reel can be closed in a single walk.
  build: >-
    Go through the film once, and note the last scene of each actor. Then go through it again. Keep the farthest last scene of all actors in the current reel. When you are exactly at this scene, the reel is finished. Note its length, and begin the next one with the following scene.
  corners: >-
    The farthest place can grow while you walk, also shortly before the end. The last scene of the film always closes a reel. If one actor plays in the first and the last scene, there is only one reel.
complexity:
  time: O(n)
  space: O(n)
  why: You walk through the film twice. The list of last scenes has at most 26 entries.
method:
  name: Close as soon as nothing sticks out
  spot:
    - Cut a row into as many parts as possible
    - Equal items must be in the same part
    - An early cut leaves more for the rest
  steps:
    - Note the last place of each item.
    - Walk and keep the farthest last place.
    - Cut when you reach it.
  why: >-
    Before the farthest last scene, no cut is possible, because some actor of this reel would appear in the next one as well. At this scene, a cut is allowed, since all actors of the reel have had their last scene. So this is the earliest possible end of the first reel. Take any best way to cut the film. Its first reel ends here or later. If it ends later, you can add a cut here, and the number of reels does not get smaller. So cutting as early as possible is always one of the best ways, and the same holds for the rest of the film.
ways:
  - name: Search the rest at each scene
    time: O(n²)
    note: Good for a few thousand scenes.
  - name: Last scenes and one walk
    time: O(n)
    note: Short and quick, and nothing can go wrong with the order.
  - name: Join overlapping stretches
    time: O(n)
    note: Each actor has a stretch from the first to the last scene. Stretches that overlap belong to one reel. This is the same as joining meetings in a calendar.
tips:
  - If you need to know something about the future, collect it in a first walk.
  - For as many parts as possible, ask for the earliest place where a part can end.
  - Test with a film like "abac", where the end moves while you walk.
twists:
  - change: Each scene has several actors.
    then: Nothing changes. In each scene, look at the last scenes of all its actors.
  - change: An actor may appear in at most two reels.
    then: The earliest cut is not always best any more. This needs a table over the places.
  - change: The actors have names, and there can be many thousands.
    then: Use a map in place of a list with 26 entries.
practice:
  name: Partition Labels
  url: https://leetcode.com/problems/partition-labels/
bug:
  hints:
    - In the samples, the first actor of a reel is also in its last scene.
    - The film is "abab". The first actor has the last scene at place 3. Can you cut there?
  broken: 'if (i === start) end = last.get(film[i])!'
  fixed: 'end = Math.max(end, last.get(film[i])!)'
  why: The broken line only asks the first actor of each reel. Others who come in later may still appear after this place.
---
An old film has a single actor in each scene. Each actor has a letter, and most of them appear in several scenes.

The museum wants to cut the film into reels. A reel is a part of the film without gaps, and all reels together give the whole film in the right order. But there is a rule. All scenes with the same actor must be on the same reel, so that each actor has to be written on one box only.

The museum wants as many reels as possible. How many scenes does each reel have?

## Input

One line with a letter for each scene, in the order of the film.

## Output

Print the numbers of scenes of the reels, in the order of the film.

## Limits

- the film has from `1` to `200,000` scenes
- all letters are from `a` to `z`
