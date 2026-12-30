import sys
from heapq import heapify, heappop, heappush


def main():
    n, m, *data = map(int, sys.stdin.buffer.read().split())
    wide = m + 2
    heights = [0] * wide
    for row in range(n):
        heights += [0, *data[row * m : row * m + m], 0]
    heights += [0] * wide

    seen = [False] * len(heights)
    for i in range(wide):
        seen[i] = seen[-1 - i] = True
    for row in range(1, n + 1):
        seen[row * wide] = seen[row * wide + m + 1] = True

    open_blocks = []
    for row in range(1, n + 1):
        for column in range(1, m + 1):
            if row in (1, n) or column in (1, m):
                i = row * wide + column
                seen[i] = True
                open_blocks.append((heights[i], i))
    heapify(open_blocks)

    water = 0
    while open_blocks:
        level, start = heappop(open_blocks)
        wet = [start]
        for at in wet:
            for other in (at - wide, at + wide, at - 1, at + 1):
                if seen[other]:
                    continue
                seen[other] = True
                height = heights[other]
                if height > level:
                    heappush(open_blocks, (height, other))
                else:
                    water += level - height
                    wet.append(other)
    print(water)


main()
