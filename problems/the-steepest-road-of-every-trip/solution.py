import sys


def main():
    n, *numbers = map(int, sys.stdin.buffer.read().split())
    roads = sorted(zip(numbers[2::3], numbers[::3], numbers[1::3]))
    above = list(range(n + 1))
    sizes = [1] * (n + 1)

    def find(village):
        while above[village] != village:
            above[village] = above[above[village]]
            village = above[village]
        return village

    total = 0
    for steep, a, b in roads:
        top, other = find(a), find(b)
        total += steep * sizes[top] * sizes[other]
        if sizes[top] < sizes[other]:
            top, other = other, top
        above[other] = top
        sizes[top] += sizes[other]
    print(total)


main()
