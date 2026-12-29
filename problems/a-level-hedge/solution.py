import sys
from heapq import heappop, heappush


def main():
    n, k, *heights = map(int, sys.stdin.buffer.read().split())
    low, high = [], []
    low_size = low_sum = high_sum = 0
    least, first = float("inf"), 0
    for i, height in enumerate(heights):
        start = i - k + 1
        if start > 0:
            gone = heights[start - 1]
            if (-gone, 1 - start) >= low[0]:
                low_sum -= gone
                low_size -= 1
            else:
                high_sum -= gone
        while low and -low[0][1] < start:
            heappop(low)
        while high and high[0][1] < start:
            heappop(high)

        if low and (-height, -i) > low[0]:
            heappush(low, (-height, -i))
            low_sum += height
            low_size += 1
        else:
            heappush(high, (height, i))
            high_sum += height

        half = (min(i + 1, k) + 1) // 2
        if low_size > half:
            value, place = heappop(low)
            heappush(high, (-value, -place))
            low_sum += value
            high_sum -= value
        elif low_size < half:
            value, place = heappop(high)
            heappush(low, (-value, -place))
            low_sum += value
            high_sum -= value
        low_size = half
        while low and -low[0][1] < start:
            heappop(low)
        while high and high[0][1] < start:
            heappop(high)

        if start >= 0:
            work = high_sum - low_sum - low[0][0] * (2 * half - k)
            if work < least:
                least, first = work, start + 1
    print(least, first)


main()
