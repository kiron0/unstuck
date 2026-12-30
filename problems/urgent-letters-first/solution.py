import sys
from bisect import bisect_right
from collections import defaultdict


def main():
    _, *letters = map(int, sys.stdin.buffer.read().split())
    levels = defaultdict(list)
    for place, letter in enumerate(letters, 1):
        levels[letter].append(place)
    done = []
    last = 0
    for letter in sorted(levels, reverse=True):
        level = levels[letter]
        start = bisect_right(level, last)
        done += level[start:]
        done += level[:start]
        last = done[-1]
    print(*done)


main()
