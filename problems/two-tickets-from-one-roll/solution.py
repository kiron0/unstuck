import sys


def main():
    numbers = list(map(int, sys.stdin.read().split()))
    scores = [(1 << (low ^ high).bit_length()) - 1 for low, high in zip(numbers[1::2], numbers[2::2])]
    print("\n".join(map(str, scores)))


main()
