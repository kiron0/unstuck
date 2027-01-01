import sys


def main():
    _, *numbers = map(int, sys.stdin.buffer.read().split())
    bowls = list(zip(numbers[::2], numbers[1::2]))
    total = 0
    for nuts, limit in bowls:
        total ^= nuts % (limit + 1)
    if total:
        for i, (nuts, limit) in enumerate(bowls, 1):
            wanted = total ^ (nuts % (limit + 1))
            amount = (nuts - wanted) % (limit + 1)
            if wanted <= limit and amount <= nuts:
                print(i, amount)
                return
    print(0, 0)


main()
