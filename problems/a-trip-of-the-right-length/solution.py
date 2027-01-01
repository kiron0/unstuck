import sys
from collections import deque
from itertools import accumulate


def main():
    n, shortest, longest, *days = map(int, sys.stdin.read().split())
    totals = [0] + list(accumulate(days))
    starts = deque()
    best = -float("inf")
    for end in range(shortest, n + 1):
        start = end - shortest
        while starts and totals[starts[-1]] >= totals[start]:
            starts.pop()
        starts.append(start)
        if starts[0] < end - longest:
            starts.popleft()
        best = max(best, totals[end] - totals[starts[0]])
    print(best)


main()
