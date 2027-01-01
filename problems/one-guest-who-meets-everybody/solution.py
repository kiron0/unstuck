import sys
from bisect import bisect_left, bisect_right


def main():
    n, *values = map(int, sys.stdin.read().split())
    starts, ends = values[::2], values[1::2]
    coming, leaving = sorted(starts), sorted(ends)
    print(min(
        bisect_left(leaving, start) + n - bisect_right(coming, end)
        for start, end in zip(starts, ends)
    ))


main()
