import sys


def main():
    n, *cards = map(int, sys.stdin.buffer.read().split())

    total = 0
    for place in range(30):
        holes = sum(card >> place & 1 for card in cards)
        total += holes * (n - holes)

    print(total)


main()
