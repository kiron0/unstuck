import sys


def main():
    n, *stones = map(int, sys.stdin.buffer.read().split())
    start = end = jumps = 0
    while end < n - 1:
        farthest = max(stone + stones[stone] for stone in range(start, end + 1))
        if farthest <= end:
            print(-1)
            return
        start, end = end + 1, farthest
        jumps += 1
    print(jumps)


main()
