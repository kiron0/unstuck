import sys


def main():
    _, *scores = map(int, sys.stdin.buffer.read().split())
    low, high = 0, 1000 * max(scores) + 1
    while high - low > 1:
        middle = (low + high) // 2
        stop, skip = 0, 0
        for score in scores:
            value = 1000 * score - middle
            stop, skip = (stop if stop > skip else skip) + value, stop
        if max(stop, skip) >= 0:
            low = middle
        else:
            high = middle
    print(low)


main()
