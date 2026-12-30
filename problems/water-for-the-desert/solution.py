import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, m = map(int, lines[0].split())
    need = [10**9] * (m - 1) + [0]
    for line in reversed(lines[1 : n + 1]):
        after = 10**9
        row = list(map(int, line.split()))
        for j in range(m - 1, -1, -1):
            below = need[j]
            after = (below if below < after else after) - row[j]
            if after < 0:
                after = 0
            need[j] = after
    print(need[0])


main()
