import sys
from heapq import heappop, heappush


def main():
    n, *days = map(int, sys.stdin.buffer.read().split())
    concerts = sorted(zip(days[::2], days[1::2]))
    waiting = []
    heard = 0
    day = 0
    following = 0
    while following < n or waiting:
        if not waiting:
            day = max(day, concerts[following][0])
        while following < n and concerts[following][0] <= day:
            heappush(waiting, concerts[following][1])
            following += 1
        while waiting and waiting[0] < day:
            heappop(waiting)
        if waiting:
            heappop(waiting)
            heard += 1
            day += 1
    print(heard)


main()
