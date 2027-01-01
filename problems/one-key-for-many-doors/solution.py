import sys
from itertools import accumulate
from operator import xor


def main():
    n, _, *numbers = map(int, sys.stdin.buffer.read().split())
    before = list(accumulate(numbers[:n], xor, initial=0))
    questions = zip(numbers[n::2], numbers[n + 1::2])
    print("\n".join(str(before[b] ^ before[a - 1]) for a, b in questions))


main()
