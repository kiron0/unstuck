import sys
from bisect import bisect_right

MOD = 1000000007


def main():
    n, t, *weights = map(int, sys.stdin.read().split())
    weights.sort()
    powers = [1]
    for _ in range(n):
        powers.append(2 * powers[-1] % MOD)
    groups = 0
    for left, weight in enumerate(weights):
        right = bisect_right(weights, t - weight) - 1
        if right < left:
            break
        groups += powers[right - left]
    print(groups % MOD)


main()
