import sys


def main():
    n, m, *pairs = map(int, sys.stdin.buffer.read().split())
    quarrels = [[] for _ in range(n + 1)]
    for a, b in zip(pairs[::2], pairs[1::2]):
        quarrels[a].append(b)
        quarrels[b].append(a)

    side = [-1] * (n + 1)
    old = 0
    for first in range(1, n + 1):
        if side[first] >= 0:
            continue
        side[first] = 0
        sides = [0, 0]
        group = [first]
        for child in group:
            sides[side[child]] += 1
            for other in quarrels[child]:
                if side[other] == side[child]:
                    print(-1)
                    return
                if side[other] < 0:
                    side[other] = 1 - side[child]
                    group.append(other)
        old += min(sides)

    print(old)


main()
