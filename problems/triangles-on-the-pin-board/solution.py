import sys
from math import atan2, pi


def pairs_below(limit, angles):
    total = 0
    ahead = 0
    for i in range(len(angles) // 2):
        border = angles[i] + limit
        while angles[ahead] < border:
            ahead += 1
        total += ahead - i
    return total


def main():
    n, *numbers = map(int, sys.stdin.read().split())
    pins = list(zip(numbers[::2], numbers[1::2]))
    tiny = 1e-9
    right = 0
    obtuse = 0
    flat = 0
    for pin in pins:
        x, y = pin
        angles = sorted(atan2(b - y, a - x) for a, b in pins if (a, b) != pin)
        angles += [angle + 2 * pi for angle in angles]
        acute_pairs = pairs_below(pi / 2 - tiny, angles)
        right_pairs = pairs_below(pi / 2 + tiny, angles)
        obtuse_pairs = pairs_below(pi - tiny, angles)
        flat_pairs = pairs_below(pi + tiny, angles)
        right += right_pairs - acute_pairs
        obtuse += obtuse_pairs - right_pairs
        flat += flat_pairs - obtuse_pairs
    total = n * (n - 1) * (n - 2) // 6
    print(total - right - obtuse - flat // 2, right, obtuse)


main()
