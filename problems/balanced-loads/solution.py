import sys
from collections import defaultdict


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k = data[0], data[1]

    seen = defaultdict(int)
    pairs = 0
    for tilt in data[2 : 2 + n]:
        r = tilt % k
        pairs += seen.get((k - r) % k, 0)
        seen[r] += 1

    print(pairs)


main()
