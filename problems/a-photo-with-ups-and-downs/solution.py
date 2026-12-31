import sys
from itertools import accumulate


def main():
    mod = 1000000007
    _, plan = sys.stdin.read().split()
    ways = [1]
    for letter in plan:
        totals = list(accumulate(ways, initial=0))
        if letter == "U":
            ways = [total % mod for total in totals]
        else:
            last = totals[-1]
            ways = [(last - total) % mod for total in totals]
    print(sum(ways) % mod)


main()
