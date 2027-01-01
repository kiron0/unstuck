import sys
from operator import mul

PRIME = 1000000007


def multiply(a, b):
    columns = list(zip(*b))
    return [[sum(map(mul, row, column)) % PRIME for column in columns] for row in a]


def main():
    n, m, k, *numbers = map(int, sys.stdin.read().split())
    table = [[0] * (n + 1) for _ in range(n + 1)]
    for a, b in zip(numbers[::2], numbers[1::2]):
        table[a - 1][b - 1] += 1
    table[n - 1][n] = table[n][n] = 1

    row = [[1] + [0] * n]
    steps = k + 1
    while steps:
        if steps & 1:
            row = multiply(row, table)
        steps >>= 1
        if steps:
            table = multiply(table, table)
    print(row[0][n])


main()
