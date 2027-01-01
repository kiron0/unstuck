import sys


def main():
    n, _, *numbers = map(int, sys.stdin.buffer.read().split())
    notes = list(zip(numbers[::3], numbers[1::3], numbers[2::3]))
    boss = list(range(n + 1))

    def find(key):
        while boss[key] != key:
            boss[key] = boss[boss[key]]
            key = boss[key]
        return key

    for kind, a, b in notes:
        if kind == 1:
            boss[find(a)] = find(b)
    print(sum(kind == 2 and find(a) == find(b) for kind, a, b in notes))


main()
