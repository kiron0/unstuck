---
title: Moss garden
level: easy
topic: graphs
added: 2026-12-28T23:12:00+06:00
summary: Moss grows from many patches at once. Find out when the whole garden is green, and how much turns green last.
time: 2
memory: 256
samples: 2
notes:
  - The moss needs four hours to get to the corner at the bottom right. This is the only plot that is still bare after three hours.
  - The stones close off the plot on the right, so it stays bare.
hints:
  - Follow the moss hour by hour. Which plots can turn green in the next hour?
  - Only the plots that turned green in the last hour can spread it further. All older ones have green neighbours already.
  - Put all patches into one list at the start, all with hour `0`. Take plots from the front, and add their bare neighbours at the back with one hour more.
quiz:
  options: [shortest-paths, union-find, dynamic-programming]
  tell: >-
    Something spreads by one step in each round, and every step costs the same. That is a search in rings. Here it starts at many places at the same time.
thinking:
  limits: >-
    250,000 plots. Going through the garden once or twice is cheap. Going through it again for each hour can take 250,000 rounds.
  slow: >-
    For each hour, look at all plots and mark the neighbours of green ones. In a garden with long walls of stone, the moss moves by one plot in each hour, and you look at all the others for nothing.
  pattern: >-
    Only the edge of the moss is alive. A plot spreads the moss exactly once, in the hour after it turned green. So keep the edge in a list. It does not matter that there are many patches: they are simply all in the list when you begin.
  build: >-
    Store the hour for each plot, and `-1` for a bare one. Put every patch into the queue with hour `0`. Take the first plot, and give each bare neighbour its hour plus one. Because the queue is in order of the hours, the last plot has the highest hour. Count how many plots share it.
  corners: >-
    If some plot is still bare at the end, print `-1`. Stones never turn green, and they are not counted. When the garden is green from the start, the answer is hour `0`, and all patches count as last.
complexity:
  time: O(R × C)
  space: O(R × C)
  why: Every plot enters the queue once and looks at four neighbours.
method:
  name: One search from many starts
  spot:
    - Something spreads step by step from several places
    - You want the distance to the nearest of many places
    - Every step costs the same
  steps:
    - Put all starting places into the queue, each with the distance `0`.
    - Take the place at the front.
    - Give each new neighbour the distance plus one, and put it at the back.
    - Go on until the queue is empty. Places without a distance cannot be reached.
  why: >-
    Imagine one more place that leads to all starts for free. Then this is an ordinary search from a single place. The queue holds distances in rising order, and never more than two different ones. So the first time a place is reached, it is reached from its nearest start.
ways:
  - name: Look at all plots in every hour
    time: O((R × C)²)
    note: Fine for gardens up to about 100 by 100.
  - name: A search from each patch
    time: O(p × R × C)
    note: Good for a few patches `p`. Keep the smallest hour for each plot.
  - name: One search from all patches
    time: O(R × C)
    note: The number of patches does not matter.
tips:
  - Mark a plot when you put it into the queue, not when you take it out. Otherwise it gets in several times.
  - Read the queue with a position. Removing the first item of an array can be slow.
  - Search from the many places towards the one, or from the one towards the many. Distances are the same in both directions.
twists:
  - change: Which patch does each plot get its moss from?
    then: Pass on the number of the patch together with the hour.
  - change: A gardener tries to leave before the moss blocks the way
    then: Run the search for the moss first. Then search for the gardener, who may only enter plots that are still bare at that time.
  - change: The moss needs two hours for some plots
    then: The queue is no longer in order. Use Dijkstra, or count such a plot as two steps.
practice:
  name: Darker and Darker
  url: https://atcoder.jp/contests/agc033/tasks/agc033_a
bug:
  hints:
    - Both gardens in the samples have a single patch of moss. Try two patches in opposite corners.
    - Which plots are in the queue when the search begins?
  broken: if (garden[r][c] === "M" && !queue.length) turnGreen(r, c, 0)
  fixed: if (garden[r][c] === "M") turnGreen(r, c, 0)
  why: The broken line starts from the first patch only. All other patches are treated like bare soil, so the moss seems to need far too long.
---
A garden is a grid with `R` rows and `C` columns. Some plots are covered with moss (`M`), some are bare soil (`.`), and some are stones (`#`).

In every hour, the moss spreads from each green plot to the bare plots above, below, left and right of it. It cannot grow on stones or through them.

Find the hour in which the last plot turns green, and the number of plots that turn green in that hour. The patches at the start count as hour `0`.

## Input

The first line has `R` and `C`. Each of the next `R` lines has `C` characters.

## Output

Print the hour and the number of plots, or `-1` if some soil stays bare forever.

## Limits

- `1 ≤ R, C ≤ 500`
- There is at least one plot with moss
