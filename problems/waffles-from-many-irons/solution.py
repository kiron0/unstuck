import sys
from collections import Counter


def main():
    _, waffles, *irons = map(int, sys.stdin.buffer.read().split())
    kinds = list(Counter(irons).items())
    low = 0
    high = waffles * min(irons)
    while high - low > 1:
        middle = (low + high) // 2
        if sum(middle // seconds * count for seconds, count in kinds) >= waffles:
            high = middle
        else:
            low = middle
    print(high)


main()
