import sys
from heapq import heappush, heappushpop


def best_sums(gains, count):
    heap = []
    sums = [0]
    total = 0
    for gain in gains:
        total += gain
        if len(heap) < count:
            heappush(heap, gain)
        elif count:
            total -= heappushpop(heap, gain)
        else:
            total = 0
        sums.append(total)
    return sums


def main():
    n, x, y, *numbers = map(int, sys.stdin.read().split())
    bands = sorted(zip(numbers[::3], numbers[1::3], numbers[2::3]), key=lambda band: band[1] - band[0])
    left = best_sums([a - c for a, _, c in bands], x)
    right = best_sums([b - c for _, b, c in reversed(bands)], y)
    gain = max(left[cut] + right[n - cut] for cut in range(x, n - y + 1))
    print(sum(numbers[2::3]) + gain)


main()
