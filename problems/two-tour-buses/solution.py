import sys


def main():
    _, k, *prices = map(int, sys.stdin.read().split())
    coast = prices[::2]
    hills = prices[1::2]
    changes = sorted(a - b for a, b in zip(coast, hills))
    print(sum(hills) + sum(changes[:k]))


main()
