import sys

MOD = 1000003


def main():
    _, *numbers = map(int, sys.stdin.read().split())
    count = turns = total = product = 1
    for prime, power in zip(numbers[::2], numbers[1::2]):
        pairs = power * (power + 1) // 2 * turns
        product = pow(product, power + 1, MOD) * pow(prime, pairs, MOD) % MOD
        total = total * (pow(prime, power + 1, MOD) - 1) * pow(prime - 1, -1, MOD) % MOD
        count = count * (power + 1) % MOD
        turns = turns * (power + 1) % (MOD - 1)
    print(count, total, product)


main()
