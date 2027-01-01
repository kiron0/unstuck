import sys


def main():
    n, *chairs = map(int, sys.stdin.read().split())
    red = sum(chairs)
    inside = best = sum(chairs[:red])
    for start in range(n):
        inside += chairs[(start + red) % n] - chairs[start]
        if inside > best:
            best = inside
    print(red - best)


main()
