import sys


def main():
    _, ribbons = sys.stdin.read().split()
    n = len(ribbons)

    rest = [0] * n
    threes = [0] * n
    product, count = 1, 0
    for i in range(1, n):
        number = i
        while number % 3 == 0:
            number //= 3
            count += 1
        product = product * number % 3
        rest[i] = product
        threes[i] = count
    rest[0] = 1

    total = 0
    top = n - 1
    for i, ribbon in enumerate(ribbons):
        if threes[i] + threes[top - i] == threes[top]:
            total += rest[top] * rest[i] * rest[top - i] * "rgb".index(ribbon)
    print("rgb"[(-total if n % 2 == 0 else total) % 3])


main()
