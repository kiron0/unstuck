import sys


def main():
    n, k, *numbers = map(int, sys.stdin.read().split())
    totals = [0] + numbers[:n]
    below = [[] for _ in range(n + 1)]
    for hut, above in enumerate(numbers[n:], 2):
        below[above].append(hut)
    seen = {0: 1}
    stack = [1]
    ways = 0
    while stack:
        hut = stack.pop()
        if hut < 0:
            seen[totals[-hut]] -= 1
            continue
        total = totals[hut]
        ways += seen.get(total - k, 0)
        seen[total] = seen.get(total, 0) + 1
        stack.append(-hut)
        for other in below[hut]:
            totals[other] += total
            stack.append(other)
    print(ways)


main()
