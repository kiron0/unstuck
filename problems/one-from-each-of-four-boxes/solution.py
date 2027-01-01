import sys
from collections import Counter


def main():
    lines = sys.stdin.read().strip().split("\n")
    _, s = map(int, lines[0].split())
    first, second, third, fourth = (list(map(int, line.split())) for line in lines[1:5])
    counts = Counter(a + b for a in first for b in second)
    ways = 0
    for c in third:
        rest = s - c
        for d in fourth:
            if rest - d in counts:
                ways += counts[rest - d]
    print(ways)


main()
