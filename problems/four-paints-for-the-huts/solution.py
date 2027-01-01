import sys


def main():
    n, _, *numbers = map(int, sys.stdin.buffer.read().split())
    taken = [0] * (n + 1)
    later = [[] for _ in range(n + 1)]
    for a, b in zip(numbers[::2], numbers[1::2]):
        later[min(a, b)].append(max(a, b))

    colours = []
    for hut in range(1, n + 1):
        colour = 1
        while taken[hut] >> colour & 1:
            colour += 1
        colours.append(colour)
        for other in later[hut]:
            taken[other] |= 1 << colour
    print(*colours)


main()
