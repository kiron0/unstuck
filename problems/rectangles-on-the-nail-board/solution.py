import sys
from collections import defaultdict


def main():
    data = list(map(int, sys.stdin.read().split()))
    nails = list(zip(data[1::2], data[2::2]))
    groups = defaultdict(list)
    for i, (x, y) in enumerate(nails):
        for a, b in nails[:i]:
            dx = x - a
            dy = y - b
            groups[((x + a) * 4001 + y + b) * 8000001 + dx * dx + dy * dy].append((dx, dy))
    count = 0
    smallest = 10**9
    for group in groups.values():
        if len(group) == 1:
            continue
        count += len(group) * (len(group) - 1) // 2
        for i, (dx, dy) in enumerate(group):
            for a, b in group[:i]:
                area = abs(dx * b - dy * a) // 2
                if area < smallest:
                    smallest = area
    print(count, smallest if count else 0)


main()
