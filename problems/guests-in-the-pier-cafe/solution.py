import sys
from collections import deque


def main():
    _, w, *times = map(int, sys.stdin.read().split())
    inside = deque()
    for time in times:
        inside.append(time)
        while inside[0] < time - w:
            inside.popleft()
        print(len(inside))


main()
