import sys


def main():
    n, *numbers = map(int, sys.stdin.buffer.read().split())
    answers = []
    for a, b, c in zip(*[iter(numbers)] * 3):
        positions = pow(b, c, 1000000006)
        answers.append(pow(a, positions, 1000000007))
    print("\n".join(map(str, answers)))


main()
