import sys


def main():
    n, k, *boxes = map(int, sys.stdin.read().split())
    total = sum(boxes[n - k :])
    best = total
    from_left = 0
    for left in range(1, k + 1):
        total += boxes[left - 1] - boxes[n - k + left - 1]
        if total > best:
            best = total
            from_left = left
    print(best, from_left)


main()
