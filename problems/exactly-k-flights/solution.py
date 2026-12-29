import sys

NONE = float("inf")


def main():
    n, m, k, *data = map(int, sys.stdin.buffer.read().split())
    table = [[NONE] * n for _ in range(n)]
    for a, b, c in zip(*[iter(data)] * 3):
        table[a - 1][b - 1] = min(table[a - 1][b - 1], c)

    def join(row, columns):
        return [min(map(int.__add__, row, column)) for column in columns]

    huge = 10**18
    table = [[min(price, huge) for price in row] for row in table]
    best = [0] + [huge] * (n - 1)
    while k:
        columns = list(zip(*table))
        if k % 2:
            best = [min(price, huge) for price in join(best, columns)]
        table = [[min(price, huge) for price in join(row, columns)] for row in table]
        k //= 2

    print(-1 if best[-1] >= huge else best[-1])


main()
