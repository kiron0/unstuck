import sys


def main():
    n, *numbers = map(int, sys.stdin.buffer.read().split())
    starts, ends = numbers[::2], numbers[1::2]
    place = {end: i for i, end in enumerate(sorted(set(ends)), 1)}

    tree = [0] * (n + 1)
    inside = [0] * n
    for shift in sorted(range(n), key=lambda i: (-starts[i], ends[i])):
        end = place[ends[shift]]
        count = 0
        at = end
        while at > 0:
            count += tree[at]
            at &= at - 1
        inside[shift] = count
        at = end
        while at <= n:
            tree[at] += 1
            at += at & -at

    print(*inside)


main()
