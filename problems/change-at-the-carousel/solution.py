import sys


def main():
    _, *notes = map(int, sys.stdin.read().split())
    fives = tens = 0
    for i, note in enumerate(notes):
        if note == 5:
            fives += 1
        elif note == 10:
            fives -= 1
            tens += 1
        elif tens:
            fives -= 1
            tens -= 1
        else:
            fives -= 3
        if fives < 0:
            print(i)
            return
    print(len(notes))


main()
