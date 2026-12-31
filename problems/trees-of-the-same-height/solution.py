import sys
from bisect import bisect_left, bisect_right


def main():
    n, _, *numbers = map(int, sys.stdin.read().split())
    row = numbers[:n]
    lines = []
    for height in numbers[n:]:
        first = bisect_left(row, height) + 1
        last = bisect_right(row, height)
        lines.append(f"{first} {last}" if first <= last else "none")
    print("\n".join(lines))


main()
