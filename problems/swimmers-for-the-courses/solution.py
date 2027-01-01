import sys
from heapq import heapify, heapreplace

SCALE = 10 ** 25


def main():
    n, k, *values = map(int, sys.stdin.read().split())

    def entry(place, missing, size):
        return -(missing * SCALE // (size * (size + 1))), place, missing, size

    waiting = [
        entry(place, t - p, t)
        for place, (p, t) in enumerate(zip(values[::2], values[1::2]))
    ]
    heapify(waiting)
    joined = [0] * n
    for _ in range(k):
        _, place, missing, size = waiting[0]
        joined[place] += 1
        heapreplace(waiting, entry(place, missing, size + 1))
    print(*joined)


main()
