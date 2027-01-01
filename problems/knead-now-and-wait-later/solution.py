import sys


def main():
    _, *numbers = map(int, sys.stdin.buffer.read().split())
    clock = ready = 0
    for rise, knead in sorted(zip(numbers[1::2], numbers[::2]), reverse=True):
        clock += knead
        ready = max(ready, clock + rise)
    print(ready)


main()
