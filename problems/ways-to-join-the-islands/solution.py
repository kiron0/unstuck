import sys

MOD = 1000000007


def determinant(table):
    size = len(table)
    result = 1
    for column in range(size):
        row = column
        while row < size and table[row][column] == 0:
            row += 1
        if row == size:
            return 0
        if row != column:
            table[row], table[column] = table[column], table[row]
            result = -result
        top = table[column]
        result = result * top[column] % MOD
        inverse = pow(top[column], MOD - 2, MOD)
        for below in range(column + 1, size):
            factor = table[below][column] * inverse % MOD
            if factor:
                table[below] = [(x - factor * y) % MOD for x, y in zip(table[below], top)]
    return result % MOD


def main():
    n, _, *ends = map(int, sys.stdin.read().split())
    table = [[0] * n for _ in range(n)]
    for a, b in zip(ends[::2], ends[1::2]):
        table[a - 1][a - 1] += 1
        table[b - 1][b - 1] += 1
        table[a - 1][b - 1] -= 1
        table[b - 1][a - 1] -= 1
    print(determinant([line[: n - 1] for line in table[: n - 1]]))


main()
