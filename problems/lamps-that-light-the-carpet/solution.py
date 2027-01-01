import sys


def main():
    _, left, low, right, high, *numbers = map(int, sys.stdin.buffer.read().split())
    useful = 0
    for x, y, radius in zip(numbers[::3], numbers[1::3], numbers[2::3]):
        dx = max(left - x, 0, x - right)
        dy = max(low - y, 0, y - high)
        useful += dx * dx + dy * dy <= radius * radius
    print(useful)


main()
