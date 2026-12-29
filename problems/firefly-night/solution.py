from math import isqrt


def main():
    n, low, high = map(int, input().split())
    root = isqrt(n)

    def flashes(top):
        total = sum(n // firefly for firefly in range(1, min(top, root) + 1))
        if top > root:
            total += sum(min(top, n // times) for times in range(1, root + 1)) - root * root
        return total

    print(flashes(high) - flashes(low - 1))


main()
