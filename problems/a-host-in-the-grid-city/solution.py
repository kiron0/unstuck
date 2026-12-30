import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    homes = list(zip(data[1::2], data[2::2]))
    sums = [x + y for x, y in homes]
    gaps = [x - y for x, y in homes]
    low_sum, high_sum = min(sums), max(sums)
    low_gap, high_gap = min(gaps), max(gaps)
    walks = [
        max(high_sum - total, total - low_sum, high_gap - gap, gap - low_gap)
        for total, gap in zip(sums, gaps)
    ]
    best = min(walks)
    print(walks.index(best) + 1, best)


main()
