import sys


def main():
    n, _, *numbers = map(int, sys.stdin.read().split())
    before = [[] for _ in range(n + 1)]
    exits = [0] * (n + 1)
    for start, end in zip(numbers[::2], numbers[1::2]):
        before[end].append(start)
        exits[start] += 1
    calm = [hut for hut in range(1, n + 1) if not exits[hut]]
    for hut in calm:
        for previous in before[hut]:
            exits[previous] -= 1
            if not exits[previous]:
                calm.append(previous)
    print(len(calm))
    if calm:
        print(*sorted(calm))


main()
