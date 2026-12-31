import sys

BASES = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)


def prime(n):
    for base in BASES:
        if n % base == 0:
            return n == base
    odd = n - 1
    halvings = 0
    while odd % 2 == 0:
        odd //= 2
        halvings += 1
    for base in BASES:
        power = pow(base, odd, n)
        if power in (1, n - 1):
            continue
        for _ in range(halvings - 1):
            power = power * power % n
            if power == n - 1:
                break
        else:
            return False
    return True


def main():
    _, *boxes = map(int, sys.stdin.read().split())
    for tiles in boxes:
        print("row" if tiles == 1 or prime(tiles) else "rectangle")


main()
