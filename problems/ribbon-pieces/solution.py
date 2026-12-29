import sys


def main():
    n, g, *lengths = map(int, sys.stdin.buffer.read().split())
    parts = [length // g for length in lengths if length % g == 0]
    most = max(parts, default=0)
    ribbons = [0] * (most + 1)
    for part in parts:
        ribbons[part] += 1

    exact = [0] * (most + 2)
    for size in range(most, 0, -1):
        together = sum(ribbons[size::size])
        if together > 1:
            exact[size] = together * (together - 1) // 2 - sum(exact[2 * size :: size])
    print(exact[1])


main()
