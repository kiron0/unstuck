import sys
from collections import Counter


def main():
    _, *boots = sys.stdin.read().split()
    counts = Counter(zip(boots, sorted(boots)))
    direct = sum(min(counts[one, other], counts[other, one]) for one, other in ("12", "13", "23"))
    circles = abs(counts["1", "2"] - counts["2", "1"])
    print(direct + 2 * circles)


main()
