import sys


def main():
    _, *data = map(int, sys.stdin.buffer.read().split())
    answers = []
    for a, b in zip(data[::2], data[1::2]):
        if a < b:
            a, b = b, a
        turn = 0
        while a != b and a < 2 * b:
            a, b = b, a - b
            turn ^= 1
        answers.append("second" if turn else "first")
    print("\n".join(answers))


main()
