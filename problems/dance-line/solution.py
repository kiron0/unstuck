import sys
from itertools import accumulate


def main():
    n, *line = map(int, sys.stdin.buffer.read().split())
    tree = [0] * (n + 1)
    swaps = 0
    for i, height in enumerate(line):
        swaps += i
        at = height
        while at:
            swaps -= tree[at]
            at &= at - 1
        at = height
        while at <= n:
            tree[at] += 1
            at += at & -at

    changes = (n + 1 - 2 * height for height in line[:-1])
    totals = list(accumulate(changes, initial=swaps))
    best = min(totals)
    print(best, totals.index(best))


main()
