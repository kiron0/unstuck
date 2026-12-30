import sys


def main():
    a, m, pulls = sys.stdin.read().split()
    a, m = int(a), int(m)
    shown = 1 % m
    for digit in pulls:
        shown = pow(shown, 10, m) * pow(a, int(digit), m) % m
    print(shown)


main()
