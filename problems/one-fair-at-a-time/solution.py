import sys
from heapq import heapify, heappop, heappush


def main():
    n, k, coins, *data = map(int, sys.stdin.buffer.read().split())
    closed = list(zip(data[::2], data[1::2]))
    heapify(closed)
    open_fairs = []
    for _ in range(k):
        while closed and closed[0][0] <= coins:
            heappush(open_fairs, -heappop(closed)[1])
        if not open_fairs:
            break
        coins -= heappop(open_fairs)
    print(coins)


main()
