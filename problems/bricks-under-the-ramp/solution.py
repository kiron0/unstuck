import sys


def bricks(n, m, a, b):
    total = 0
    while True:
        whole, a = divmod(a, m)
        total += n * (n - 1) // 2 * whole
        whole, b = divmod(b, m)
        total += n * whole

        rows, rest = divmod(a * n + b, m)
        if rows == 0:
            return total
        n, m, a, b = rows, a, m, rest


def main():
    _, *numbers = map(int, sys.stdin.read().split())
    ramps = zip(numbers[::4], numbers[1::4], numbers[2::4], numbers[3::4])
    print("\n".join(str(bricks(*ramp)) for ramp in ramps))


main()
