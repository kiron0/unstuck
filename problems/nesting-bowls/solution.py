import sys
from bisect import bisect_left


def main():
    n, *sizes = map(int, sys.stdin.buffer.read().split())
    bowls = sorted(zip(sizes[::2], sizes[1::2]), key=lambda bowl: (bowl[0], -bowl[1]))

    ends = []
    for _, height in bowls:
        place = bisect_left(ends, height)
        if place == len(ends):
            ends.append(height)
        else:
            ends[place] = height

    print(len(ends))


main()
