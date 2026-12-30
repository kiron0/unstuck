import sys
from itertools import accumulate


def main():
    n, k, *parcels = map(int, sys.stdin.read().split())
    total = [0, *accumulate(parcels)]
    before = [weight * weight for weight in total]

    for trips in range(2, k + 1):
        now = [0] * (n + 1)
        slopes = []
        heights = []
        first = 0
        for i in range(trips, n + 1):
            slope = total[i - 1]
            height = before[i - 1] + slope * slope
            while len(slopes) - first > 1:
                a, b = slopes[-2], slopes[-1]
                if (heights[-1] - heights[-2]) * (slope - b) < (height - heights[-1]) * (b - a):
                    break
                slopes.pop()
                heights.pop()
            slopes.append(slope)
            heights.append(height)
            x = 2 * total[i]
            while first + 1 < len(slopes) and heights[first + 1] - heights[first] <= x * (slopes[first + 1] - slopes[first]):
                first += 1
            now[i] = heights[first] - x * slopes[first] + total[i] * total[i]
        before = now

    print(before[n])


main()
