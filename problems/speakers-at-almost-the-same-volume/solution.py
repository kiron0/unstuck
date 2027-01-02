import heapq


def main():
    input()
    heap = [-2 * volume if volume % 2 else -volume for volume in map(int, input().split())]
    quietest = -max(heap)
    heapq.heapify(heap)
    best = -heap[0] - quietest
    while heap[0] % 2 == 0:
        volume = -heap[0] // 2
        heapq.heapreplace(heap, -volume)
        if volume < quietest:
            quietest = volume
        if -heap[0] - quietest < best:
            best = -heap[0] - quietest
    print(best)


main()
