import sys


def main():
    n, *heights = map(int, sys.stdin.buffer.read().split())
    left = 0
    while left + 1 < n and heights[left] <= heights[left + 1]:
        left += 1
    if left == n - 1:
        print(0)
        return
    fewest = n - left - 1
    end = n - 1
    while end == n - 1 or heights[end] <= heights[end + 1]:
        while left >= 0 and heights[left] > heights[end]:
            left -= 1
        fewest = min(fewest, end - left - 1)
        end -= 1
    print(fewest)


main()
