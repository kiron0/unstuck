import sys


def main():
    n, _, *numbers = map(int, sys.stdin.buffer.read().split())
    first, second = numbers[:n], numbers[n:]
    length = [0] * len(second)
    shared = set(second)
    for height in first:
        if height not in shared:
            continue
        best = 0
        for j, other in enumerate(second):
            if other < height:
                if length[j] > best:
                    best = length[j]
            elif other == height:
                length[j] = best + 1
    print(max(length))


main()
