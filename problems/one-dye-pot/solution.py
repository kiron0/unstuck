import sys


def main():
    n, *flat = map(int, sys.stdin.read().split())
    clean = [flat[i * n : i * n + n] for i in range(n)]

    never = float("inf")
    cost = [[never] * n for _ in range(1 << n)]
    for first in range(n):
        cost[1 << first][first] = 0

    for done in range(1, 1 << n):
        row = cost[done]
        missing = [i for i in range(n) if not done >> i & 1]
        for last in range(n):
            spent = row[last]
            if spent == never:
                continue
            times = clean[last]
            for new in missing:
                target = cost[done | 1 << new]
                if spent + times[new] < target[new]:
                    target[new] = spent + times[new]

    print(min(cost[-1]))


main()
