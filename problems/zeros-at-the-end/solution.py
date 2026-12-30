import sys


def main():
    n, b = map(int, sys.stdin.read().split())

    def count(prime):
        factors = 0
        rest = n // prime
        while rest:
            factors += rest
            rest //= prime
        return factors

    zeros = []
    prime = 2
    while prime * prime <= b:
        times = 0
        while b % prime == 0:
            b //= prime
            times += 1
        if times:
            zeros.append(count(prime) // times)
        prime += 1
    if b > 1:
        zeros.append(count(b))
    print(min(zeros))


main()
