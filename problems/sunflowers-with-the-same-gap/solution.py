import sys
from collections import Counter


def main():
    _, gap, *heights = map(int, sys.stdin.buffer.read().split())
    counts = Counter(heights)
    if gap == 0:
        print(sum(count * (count - 1) // 2 for count in counts.values()))
    else:
        print(sum(count * counts.get(height + gap, 0) for height, count in counts.items()))


main()
