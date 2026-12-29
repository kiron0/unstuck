import sys
from heapq import heapify, heapreplace


def main():
    k, *lines = sys.stdin.read().split("\n")
    groups = [list(map(int, line.split()))[1:] for line in lines[: int(k)]]
    heap = [(group[0], i, 0) for i, group in enumerate(groups)]
    heapify(heap)
    tallest = max(group[0] for group in groups)
    best = (float("inf"), 0, 0)
    while True:
        shortest, i, place = heap[0]
        best = min(best, (tallest - shortest, shortest, tallest))
        place += 1
        if place == len(groups[i]):
            break
        height = groups[i][place]
        tallest = max(tallest, height)
        heapreplace(heap, (height, i, place))
    print(best[1], best[2])


main()
