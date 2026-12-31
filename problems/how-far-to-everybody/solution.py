import sys


def main():
    n, *places = map(int, sys.stdin.buffer.read().split())
    answers = [0] * n
    before = 0
    after = sum(places)
    for i, number in enumerate(sorted(range(n), key=places.__getitem__)):
        place = places[number]
        after -= place
        answers[number] = place * (2 * i + 1 - n) - before + after
        before += place
    print(*answers)


main()
