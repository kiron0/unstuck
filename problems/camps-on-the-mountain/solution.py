import sys
from collections import deque


def main():
    n, c, *heights = map(int, sys.stdin.buffer.read().split())
    lines = deque([(0, heights[0], heights[0] ** 2)])
    cost = 0
    for height in heights[1:]:
        while len(lines) > 1 and lines[1][0] <= height:
            lines.popleft()
        _, start, begin = lines[0]
        cost = begin - 2 * start * height + height * height + c

        new = cost + height * height
        while True:
            place, start, begin = lines[-1]
            meet = -((begin - new) // (2 * (height - start)))
            if len(lines) == 1 or meet > place:
                break
            lines.pop()
        lines.append((meet, height, new))
    print(cost)


main()
