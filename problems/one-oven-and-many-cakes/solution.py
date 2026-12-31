import sys
from heapq import heappop, heappush


def main():
    n, *numbers = map(int, sys.stdin.buffer.read().split())
    orders = sorted(zip(numbers[::2], numbers[1::2], range(1, n + 1)))
    waiting = []
    baked = []
    clock = following = 0
    while len(baked) < n:
        if not waiting:
            clock = max(clock, orders[following][0])
        while following < n and orders[following][0] <= clock:
            _, minutes, cake = orders[following]
            heappush(waiting, (minutes, cake))
            following += 1
        minutes, cake = heappop(waiting)
        clock += minutes
        baked.append(cake)
    print(*baked)


main()
