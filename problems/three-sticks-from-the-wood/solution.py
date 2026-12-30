import sys


def main():
    n, *sticks = map(int, sys.stdin.buffer.read().split())
    sticks.sort()
    ways = 0
    for long in range(2, n):
        limit = sticks[long]
        left, right = 0, long - 1
        while left < right:
            if sticks[left] + sticks[right] > limit:
                ways += right - left
                right -= 1
            else:
                left += 1
    print(ways)


main()
