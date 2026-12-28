import sys
from bisect import bisect_right


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k = data[0], data[1]
    houses = sorted(data[2 : 2 + n])

    def enough(reach):
        lamps = i = 0
        while i < n and lamps <= k:
            lamps += 1
            i = bisect_right(houses, houses[i] + 2 * reach, i)
        return lamps <= k

    low, high = 0, 10**9
    while low < high:
        middle = (low + high) // 2
        if enough(middle):
            high = middle
        else:
            low = middle + 1

    print(low)


main()
