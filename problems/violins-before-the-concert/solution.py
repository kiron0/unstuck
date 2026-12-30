import sys
from heapq import heappush, heappushpop


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    taken = []
    total = 0
    for due, time in sorted(zip(data[2::2], data[1::2])):
        if total + time <= due:
            heappush(taken, -time)
            total += time
        else:
            total += time + heappushpop(taken, -time)
    print(len(taken), total)


main()
