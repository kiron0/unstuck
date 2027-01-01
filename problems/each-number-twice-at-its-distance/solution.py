import sys


def main():
    n, *numbers = map(int, sys.stdin.read().split())
    numbers.sort(reverse=True)
    full = (1 << 2 * n) - 1

    def search(taken, left):
        if taken == full:
            return []
        free = ~taken & (taken + 1)
        for number in left:
            pair = free | free << number
            if pair > full or taken & pair:
                continue
            rest = search(taken | pair, [other for other in left if other != number])
            if rest is not None:
                return [(free, number), *rest]
        return None

    pairs = search(0, numbers)
    if pairs is None:
        print(-1)
        return
    row = [0] * (2 * n)
    for free, number in pairs:
        at = free.bit_length() - 1
        row[at] = row[at + number] = number
    print(*row)


main()
