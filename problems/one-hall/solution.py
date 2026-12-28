import sys
from bisect import bisect_left


def main():
    n, *flat = map(int, sys.stdin.buffer.read().split())
    requests = sorted(zip(flat[1::3], flat[::3], flat[2::3]))
    ends = [last for last, _, _ in requests]

    best = [0]
    for last, first, fee in requests:
        best.append(max(best[-1], best[bisect_left(ends, first)] + fee))

    print(best[n])


main()
