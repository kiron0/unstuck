import sys


def main():
    _, *questions = sys.stdin.read().splitlines()
    for question in questions:
        low, high = map(int, question.split())
        moves = (low ^ high).bit_length()
        print(low >> moves << moves)


main()
