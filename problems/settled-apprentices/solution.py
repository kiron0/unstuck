import sys


def main():
    n, *numbers = map(int, sys.stdin.buffer.read().split())
    lists = [numbers[i : i + n] for i in range(0, 2 * n * n, n)]
    wishes = [iter(row) for row in lists[:n]]
    places = [{apprentice: place for place, apprentice in enumerate(row)} for row in lists[n:]]

    taken = {}
    for apprentice in range(1, n + 1):
        while apprentice:
            workshop = next(wishes[apprentice - 1])
            table = places[workshop - 1]
            other = taken.get(workshop, 0)
            if not other or table[apprentice] < table[other]:
                taken[workshop] = apprentice
                apprentice = other

    result = {apprentice: workshop for workshop, apprentice in taken.items()}
    print(*(result[apprentice] for apprentice in range(1, n + 1)))


main()
