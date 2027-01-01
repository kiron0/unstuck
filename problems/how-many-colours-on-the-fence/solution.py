import sys


def main():
    n, _, *numbers = map(int, sys.stdin.buffer.read().split())
    tree = [0] * n + [1 << colour for colour in numbers[:n]]
    for at in range(n - 1, 0, -1):
        tree[at] = tree[2 * at] | tree[2 * at + 1]

    results = []
    events = iter(numbers[n:])
    for kind, first, second in zip(events, events, events):
        if kind == 1:
            at = n + first - 1
            tree[at] = 1 << second
            at >>= 1
            while at:
                tree[at] = tree[2 * at] | tree[2 * at + 1]
                at >>= 1
            continue
        seen = 0
        left = n + first - 1
        right = n + second
        while left < right:
            if left & 1:
                seen |= tree[left]
                left += 1
            if right & 1:
                right -= 1
                seen |= tree[right]
            left >>= 1
            right >>= 1
        results.append(bin(seen).count("1"))
    print("\n".join(map(str, results)))


main()
