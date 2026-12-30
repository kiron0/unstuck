import sys


def main():
    n, *sides = map(int, sys.stdin.buffer.read().split())
    mod = 1000000007
    inverse = [0, 1]
    for i in range(2, n):
        inverse.append((mod - mod // i) * inverse[mod % i] % mod)
    sums = [0] * (n + 2)
    throws = 0
    for square in range(n - 1, 0, -1):
        most = sides[square - 1]
        later = sums[square + 1] - sums[square + most + 1]
        throws = (most + 1 + later) * inverse[most] % mod
        sums[square] = (sums[square + 1] + throws) % mod
    print(throws)


main()
