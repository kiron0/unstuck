import sys


def main():
    first, second, train = sys.stdin.read().split()
    prime = 1000000007
    n, m = len(first), len(second)

    ways = {0: 1}
    for taken in range(n + m):
        wagon = train[taken]
        after = {}
        for i, count in ways.items():
            j = taken - i
            if i < n and first[i] == wagon:
                after[i + 1] = (after.get(i + 1, 0) + count) % prime
            if j < m and second[j] == wagon:
                after[i] = (after.get(i, 0) + count) % prime
        ways = after
    print(ways.get(n, 0))


main()
