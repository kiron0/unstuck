import sys
from collections import Counter


def main():
    _, *things = map(int, sys.stdin.read().split())
    total = sum(things)

    counts = Counter(things)
    sums = 1
    weight = 1
    while weight <= max(counts):
        count = counts[weight]
        if count > 2:
            extra = (count - 1) // 2
            counts[2 * weight] += extra
            count -= 2 * extra
        for _ in range(count):
            sums |= sums << weight
        weight += 1

    left = total // 2
    left = (sums & (1 << left + 1) - 1).bit_length() - 1
    print(total - 2 * left, sums.bit_count())


main()
