import sys
from itertools import count, islice


def main():
    n, k, *numbers = map(int, sys.stdin.buffer.read().split())
    taken = set(numbers)
    free = (number for number in count(1) if number not in taken)
    print(*islice(free, k))


main()
