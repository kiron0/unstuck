import sys


def main():
    a, b = ([int(digit) for digit in line] for line in sys.stdin.read().split())
    digits = [0] * (len(a) + len(b))
    for i, first in enumerate(a):
        for place, second in enumerate(b, i + 1):
            digits[place] += first * second
    for place in range(len(digits) - 1, 0, -1):
        carry, digits[place] = divmod(digits[place], 10)
        digits[place - 1] += carry
    print("".join(map(str, digits)).lstrip("0") or "0")


main()
