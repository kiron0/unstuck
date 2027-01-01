import sys
from itertools import accumulate


def main():
    _, m, cost, *numbers = map(int, sys.stdin.buffer.read().split())
    best = numbers[:m]
    for start in range(m, len(numbers), m):
        rising = list(accumulate((value + cost * j for j, value in enumerate(best)), max))
        falling = list(accumulate((best[j] - cost * j for j in range(m - 1, -1, -1)), max))
        falling.reverse()
        best = [
            numbers[start + j] + max(rising[j] - cost * j, falling[j] + cost * j)
            for j in range(m)
        ]
    print(max(best))


main()
