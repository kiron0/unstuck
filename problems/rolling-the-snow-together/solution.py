import sys
from itertools import accumulate


def main():
    _, *heaps = map(int, sys.stdin.buffer.read().split())
    totals = list(accumulate(heaps))
    lead = totals.pop()
    for total in reversed(totals[1:]):
        lead = max(lead, total - lead)
    print(lead)


main()
