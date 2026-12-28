import sys


def main():
    n, *heights = map(int, sys.stdin.buffer.read().split())

    left, right = 0, n - 1
    left_wall = right_wall = 0
    total = deepest = 0
    while left <= right:
        left_wall = max(left_wall, heights[left])
        right_wall = max(right_wall, heights[right])
        if left_wall < right_wall:
            depth = left_wall - heights[left]
            left += 1
        else:
            depth = right_wall - heights[right]
            right -= 1
        total += depth
        deepest = max(deepest, depth)

    print(total, deepest)


main()
