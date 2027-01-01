import sys


def main():
    n, a, b = map(int, sys.stdin.read().split())
    mod = 1000000007
    print(pow(a, (n + 1) // 2, mod) * pow(b, n // 2, mod) % mod)


main()
