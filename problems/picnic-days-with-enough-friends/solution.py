import sys
from itertools import accumulate

DAYS = 200000


def main():
    n, k, _, *numbers = map(int, sys.stdin.buffer.read().split())
    change = [0] * (DAYS + 2)
    for first, last in zip(numbers[:2 * n:2], numbers[1:2 * n:2]):
        change[first] += 1
        change[last + 1] -= 1
    good = list(accumulate(friends >= k for friends in accumulate(change)))
    questions = zip(numbers[2 * n::2], numbers[2 * n + 1::2])
    print("\n".join(str(good[last] - good[first - 1]) for first, last in questions))


main()
