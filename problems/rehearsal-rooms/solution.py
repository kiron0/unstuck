import sys
from heapq import heappop, heappush


def main():
    n, *times = map(int, sys.stdin.buffer.read().split())
    arrive = times[::2]
    leave = times[1::2]

    busy = []
    free = []
    room = [0] * n
    rooms = 0
    for band in sorted(range(n), key=arrive.__getitem__):
        while busy and busy[0][0] < arrive[band]:
            heappush(free, heappop(busy)[1])
        if free:
            room[band] = heappop(free)
        else:
            rooms += 1
            room[band] = rooms
        heappush(busy, (leave[band], room[band]))

    print(*room)


main()
