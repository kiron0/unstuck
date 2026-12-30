import sys


def main():
    n, *tarts = map(int, sys.stdin.read().split())
    rest = tarts + [0]
    for i in range(n - 2, -1, -1):
        rest[i] += rest[i + 1]
    best = [[rest[i]] * (n + 1) for i in range(n + 1)]
    for plate in range(n - 1, -1, -1):
        row = best[plate]
        largest = 1
        while plate + 2 * largest < n:
            least = min(best[plate + take][largest] for take in range(1, largest + 1))
            for take in range(largest + 1, 2 * largest + 1):
                value = best[plate + take][take]
                if value < least:
                    least = value
            row[largest] = rest[plate] - least
            largest += 1
    print(best[0][1])


main()
