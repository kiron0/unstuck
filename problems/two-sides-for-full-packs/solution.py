from collections import Counter
from math import gcd


def main():
    _, k = map(int, input().split())
    counts = Counter(gcd(plank, k) for plank in map(int, input().split()))
    groups = list(counts.items())
    ways = 0
    for i, (part, count) in enumerate(groups):
        need = k // part
        if part % need == 0:
            ways += count * (count - 1) // 2
        for other, amount in groups[:i]:
            if other % need == 0:
                ways += count * amount
    print(ways)


main()
