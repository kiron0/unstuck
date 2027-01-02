import sys
from heapq import heappop, heappush


def main():
    lines = sys.stdin.read().splitlines()
    n, _ = map(int, lines[0].split())
    line = list(range(n))
    away = []
    eaten = [0] * n
    for plate in lines[1:]:
        time, dumplings, pause = map(int, plate.split())
        while away and away[0][0] <= time:
            heappush(line, heappop(away)[1])
        if line:
            guest = heappop(line)
            eaten[guest] += dumplings
            heappush(away, (time + pause, guest))
    print("\n".join(map(str, eaten)))


main()
