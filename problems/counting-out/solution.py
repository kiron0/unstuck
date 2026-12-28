import sys


def main():
    n, start, *cards = map(int, sys.stdin.buffer.read().split())
    tree = [i & -i for i in range(n + 1)]
    steps = [1 << bit for bit in range(n.bit_length() - 1, -1, -1)]

    order = []
    place = start - 1
    for left in range(n - 1, -1, -1):
        at = 0
        need = place + 1
        for step in steps:
            if at + step <= n and tree[at + step] < need:
                at += step
                need -= tree[at]
        order.append(at + 1)
        i = at + 1
        while i <= n:
            tree[i] -= 1
            i += i & -i
        if left:
            place = (place + cards[at] - 1) % left

    print(*order)


main()
