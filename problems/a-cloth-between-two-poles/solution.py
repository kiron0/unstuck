import sys


def main():
    n, *poles = map(int, sys.stdin.buffer.read().split())
    left, right = 0, n - 1
    best = 0
    while left < right:
        low = min(poles[left], poles[right])
        best = max(best, low * (right - left))
        while left < right and poles[left] <= low:
            left += 1
        while left < right and poles[right] <= low:
            right -= 1
    print(best)


main()
