import sys


def main():
    _, *numbers = map(int, sys.stdin.buffer.read().split())
    answers = []
    for n, k in zip(numbers[::2], numbers[1::2]):
        sizes = []
        while n > 1 and 2 * k > n:
            sizes.append(n)
            k -= n // 2
            n -= n // 2
        place = 1 if n == 1 else 2 * k
        for size in reversed(sizes):
            if size % 2 == 0:
                place = 2 * place - 1
            elif place == 1:
                place = size
            else:
                place = 2 * place - 3
        answers.append(place)
    print("\n".join(map(str, answers)))


main()
