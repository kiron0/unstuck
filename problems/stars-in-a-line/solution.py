import sys
from collections import Counter
from math import gcd


def main():
    n, *numbers = map(int, sys.stdin.buffer.read().split())
    stars = sorted(zip(numbers[::2], numbers[1::2]))
    found = Counter()
    for i, (x, y) in enumerate(stars):
        seen = Counter()
        for other_x, other_y in stars[i + 1 :]:
            dx, dy = other_x - x, other_y - y
            divisor = gcd(dx, dy)
            seen[dx // divisor, dy // divisor] += 1
        found.update(Counter(seen.values()))
    most = max(found)
    print(most + 1, found[most])


main()
