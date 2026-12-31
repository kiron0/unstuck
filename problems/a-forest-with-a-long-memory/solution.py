import sys

MOD = 1000003


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, n = data[:2]
    rule = data[2 : 2 + k][::-1]
    years = data[2 + k :]
    mix = [1] + [0] * (k - 1)
    for digit in bin(n - 1)[2:]:
        square = [0] * (2 * k)
        for i, one in enumerate(mix, int(digit)):
            if one:
                square[i : i + k] = [old + one * other for old, other in zip(square[i : i + k], mix)]
        for high in range(2 * k - 1, k - 1, -1):
            amount = square.pop() % MOD
            if amount:
                square[high - k :] = [old + amount * part for old, part in zip(square[high - k :], rule)]
        mix = [value % MOD for value in square]
    print(sum(part * year for part, year in zip(mix, years)) % MOD)


main()
