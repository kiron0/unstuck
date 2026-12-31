import sys


def main():
    n, *cards = map(int, sys.stdin.read().split())
    primes = [p for p in range(2, 121) if all(p % q for q in range(2, p))]

    basis = {}
    for card in set(cards):
        parity = 0
        for i, prime in enumerate(primes):
            while card % prime == 0:
                card //= prime
                parity ^= 1 << i
        while parity:
            digit = parity.bit_length()
            if digit not in basis:
                basis[digit] = parity
                break
            parity ^= basis[digit]

    print((pow(2, n - len(basis), 1000000007) - 1) % 1000000007)


main()
