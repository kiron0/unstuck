import sys
from bisect import bisect_right
from collections import defaultdict


def main():
    first, *lines = sys.stdin.read().splitlines()
    n = int(first.split()[0])
    days = defaultdict(list)
    prices = defaultdict(list)
    for line in lines[:n]:
        item, price, day = line.split()
        days[item].append(int(day))
        prices[item].append(price)
    for line in lines[n:]:
        item, day = line.split()
        place = bisect_right(days[item], int(day))
        print(prices[item][place - 1] if place else "unknown")


main()
