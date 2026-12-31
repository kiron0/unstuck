import sys
from itertools import accumulate


def main():
    mod = 1000000007
    _, k, *pockets = map(int, sys.stdin.read().split())
    ways = [1] + [0] * k
    for limit in pockets:
        totals = list(accumulate(ways))
        ways = [total % mod for total in totals[:limit + 1]]
        ways += [(late - early) % mod for late, early in zip(totals[limit + 1:], totals)]
    print(ways[k])


main()
