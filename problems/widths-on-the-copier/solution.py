import sys
from heapq import heapify, heapreplace


def main():
    n, k, *factors = map(int, sys.stdin.read().split())
    widths = [1]
    offers = [(factor, factor, 0) for factor in factors]
    heapify(offers)
    while len(widths) < n:
        width = offers[0][0]
        widths.append(width)
        while offers[0][0] == width:
            _, factor, finger = offers[0]
            heapreplace(offers, (factor * widths[finger + 1], factor, finger + 1))
    print(widths[n - 1])


main()
