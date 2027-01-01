import sys


def main():
    n, m, *numbers = map(int, sys.stdin.buffer.read().split())
    above = [[] for _ in range(n + 1)]
    outgoing = [0] * (n + 1)
    for a, b in zip(numbers[::2], numbers[1::2]):
        above[b].append(a)
        outgoing[a] += 1

    sets = [1 << pond for pond in range(n + 1)]
    answer = [0] * (n + 1)
    finished = [pond for pond in range(1, n + 1) if outgoing[pond] == 0]
    for pond in finished:
        own = sets[pond]
        answer[pond] = bin(own).count("1")
        for higher in above[pond]:
            sets[higher] |= own
            outgoing[higher] -= 1
            if outgoing[higher] == 0:
                finished.append(higher)
    print(*answer[1:])


main()
