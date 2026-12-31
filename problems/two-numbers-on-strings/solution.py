import sys


def main():
    _, one, other, *beads = map(int, sys.stdin.read().split())
    digits = [0] + beads[::2]
    links = [0] + beads[1::2]
    total = []
    carry = 0
    while one or other or carry:
        carry, digit = divmod(digits[one] + digits[other] + carry, 10)
        total.append(digit)
        one = links[one]
        other = links[other]
    print(*total)


main()
