import sys
from bisect import bisect_left, bisect_right
from itertools import accumulate


def main():
    n, lo, hi, *changes = map(int, sys.stdin.buffer.read().split())
    levels = [0, *accumulate(changes)]
    ordered = sorted(set(levels))
    size = len(ordered)
    tree = [0] * (size + 1)
    stretches = 0
    for level in levels:
        i = bisect_right(ordered, level - lo)
        while i:
            stretches += tree[i]
            i &= i - 1
        i = bisect_left(ordered, level - hi)
        while i:
            stretches -= tree[i]
            i &= i - 1
        i = bisect_left(ordered, level) + 1
        while i <= size:
            tree[i] += 1
            i += i & -i
    print(stretches)


main()
