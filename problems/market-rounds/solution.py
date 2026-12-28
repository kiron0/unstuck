import sys


def main():
    n, w, *times = map(int, sys.stdin.buffer.read().split())

    rounds = 0
    start = -1
    for close, opening in sorted(zip(times[1::2], times[::2])):
        if opening > start:
            rounds += 1
            start = close - w

    print(rounds)


main()
