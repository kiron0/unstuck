import sys


def main():
    numbers = list(map(int, sys.stdin.read().split()))
    answers = []
    for n, k in zip(numbers[1::2], numbers[2::2]):
        if k % 3 == 0:
            n %= k + 1
            answers.append(k if n == k else n % 3)
        else:
            answers.append(n % 3)
    print("\n".join(map(str, answers)))


main()
