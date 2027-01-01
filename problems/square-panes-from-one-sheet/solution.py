import sys
from operator import add


def main():
    low, high = sorted(map(int, sys.stdin.read().split()))
    cuts = [[0] * (high + 1) for _ in range(high + 1)]
    for width in range(2, high + 1):
        for height in range(1, min(width, low + 1)):
            row = cuts[height]
            half = width // 2
            fewest = min(map(add, row[1:half + 1], row[width - 1:width - half - 1:-1]))
            if height > 1:
                row = cuts[width]
                half = height // 2
                fewest = min(fewest, min(map(add, row[1:half + 1], row[height - 1:height - half - 1:-1])))
            cuts[height][width] = cuts[width][height] = fewest + 1
    print(cuts[low][high])


main()
