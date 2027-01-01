import sys

SIZE = 2 ** 18


def main():
    n, q, *values = map(int, sys.stdin.read().split())
    counts = [0] * (SIZE * 2)
    for card in values[:n]:
        counts[card + SIZE] = 1
    for place in range(SIZE - 1, 0, -1):
        counts[place] = counts[place * 2] + counts[place * 2 + 1]

    shift = 0
    answers = []
    digits = [2 ** digit for digit in range(17, -1, -1)]
    for change in values[n:]:
        shift ^= change
        place = 1
        missing = 0
        for value in digits:
            place *= 2
            if shift & value:
                place += 1
            if counts[place] == value:
                place ^= 1
                missing += value
        answers.append(missing)
    print(*answers)


main()
