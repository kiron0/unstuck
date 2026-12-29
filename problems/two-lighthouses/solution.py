import sys
from math import gcd


def main():
    n, *numbers = map(int, sys.stdin.buffer.read().split())

    answers = []
    for a, p, b, q in zip(*[iter(numbers)] * 4):
        divisor = gcd(p, q)
        if (b - a) % divisor:
            answers.append(-1)
            continue
        modulus = q // divisor
        steps = (b - a) // divisor * pow(p // divisor, -1, modulus) % modulus
        answers.append(a + steps * p)

    print("\n".join(map(str, answers)))


main()
