import sys


def main():
    n, k, *notes = map(int, sys.stdin.buffer.read().split())
    hiker = 0
    for digit in range(30):
        bit = 1 << digit
        if sum(1 for note in notes if note & bit) % k:
            hiker += bit
    print(hiker, n % k)


main()
