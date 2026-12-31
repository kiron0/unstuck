import sys


def main():
    n, *recipes = map(int, sys.stdin.read().split())
    counts = [0] * (n + 1)
    for times in recipes:
        counts[min(times, n)] += 1

    h = n
    total = counts[n]
    while total < h:
        h -= 1
        total += counts[h]
    print(h)


main()
