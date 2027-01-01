import sys
from collections import Counter


def main():
    n, first, *numbers = map(int, sys.stdin.buffer.read().split())
    colours = numbers[:n]
    behind = numbers[n:]
    count = Counter(colours)
    left = []
    ring = first
    while ring:
        if count[colours[ring - 1]] == 1:
            left.append(ring)
        ring = behind[ring - 1]
    print(*(left or [0]))


main()
