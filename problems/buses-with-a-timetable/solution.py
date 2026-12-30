import sys
from heapq import heappop, heappush


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[:2]
    leaving = [[] for _ in range(n + 1)]
    for i in range(2, 2 + 5 * m, 5):
        leaving[data[i]].append(data[i + 1 : i + 5])

    never = 10**18
    best = [never] * (n + 1)
    best[1] = 0
    heap = [(0, 1)]
    while heap:
        now, town = heappop(heap)
        if now > best[town]:
            continue
        for other, start, period, ride in leaving[town]:
            if now > start:
                if not period:
                    continue
                start += -((start - now) // period) * period
            time = start + ride
            if time < best[other]:
                best[other] = time
                heappush(heap, (time, other))
    print(*[-1 if time == never else time for time in best[1:]])


main()
