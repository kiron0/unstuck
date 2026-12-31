import sys


def main():
    mod = 1000000007
    n, k, r, c = map(int, sys.stdin.read().split())
    jumps = [(1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2)]
    sources = [
        [(row + down) * n + column + right for down, right in jumps
         if 0 <= row + down < n and 0 <= column + right < n]
        for row in range(n) for column in range(n)
    ]
    ways = [0] * (n * n)
    ways[(r - 1) * n + c - 1] = 1
    for _ in range(k):
        ways = [sum([ways[leaf] for leaf in near]) % mod for near in sources]
    print(sum(ways) % mod)


main()
