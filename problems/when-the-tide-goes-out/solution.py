import sys
from heapq import heappop, heappush


def main():
    h, w, *values = map(int, sys.stdin.read().split())
    if values[1] > 1 and values[w] > 1:
        print(-1)
        return

    width = w + 2
    wall = [-1] * width
    dry = wall[:]
    for row in range(h):
        dry += [-1] + values[row * w:row * w + w] + [-1]
    dry += wall
    times = [float("inf")] * len(dry)
    times[width + 1] = 0
    waiting = [(0, width + 1)]
    last = h * width + w
    while waiting:
        time, stone = heappop(waiting)
        if stone == last:
            print(time)
            return
        if time > times[stone]:
            continue
        for following in (stone + 1, stone - 1, stone + width, stone - width):
            second = dry[following]
            if second < 0:
                continue
            arrival = time + 1
            if second > arrival:
                arrival = second + (second - arrival) % 2
            if arrival < times[following]:
                times[following] = arrival
                heappush(waiting, (arrival, following))


main()
