import sys
from collections import deque
from itertools import accumulate


def main():
    n, k, *coins = map(int, sys.stdin.buffer.read().split())
    starts = deque()
    shortest, first = n + 1, 0
    for day, total in enumerate(accumulate(coins, initial=0)):
        while starts and total - starts[0][1] >= k:
            start, _ = starts.popleft()
            if day - start < shortest:
                shortest, first = day - start, start + 1
        while starts and starts[-1][1] >= total:
            starts.pop()
        starts.append((day, total))
    print(f"{shortest} {first}" if first else -1)


main()
