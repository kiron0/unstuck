import sys


def main():
    n, *letters = map(int, sys.stdin.buffer.read().split())
    order = sorted(range(1, n + 1), key=lambda i: letters[i - 1])
    below = [0] * (n + 1)
    above = [0] * (n + 1)
    for one, other in zip(order, order[1:]):
        above[one] = other
        below[other] = one
    for i in range(n, 0, -1):
        above[below[i]] = above[i]
        below[above[i]] = below[i]

    passed = [-1] * (n + 1)
    for i in range(1, n + 1):
        passed[i] = max(passed[below[i]], passed[above[i]]) + 1
    print(*passed[1:])


main()
