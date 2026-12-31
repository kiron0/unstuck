import sys


def main():
    n, fire, *tents = map(int, sys.stdin.read().split())
    low = 0
    high = n - 1
    order = []
    while low <= high:
        if fire - tents[low] > tents[high] - fire:
            order.append(tents[low])
            low += 1
        else:
            order.append(tents[high])
            high -= 1
    print(*reversed(order))


main()
