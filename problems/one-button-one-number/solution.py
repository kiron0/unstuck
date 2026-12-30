import sys
from math import isqrt


def press(p, a, b):
    if b == 1:
        return 0
    size = isqrt(p - 1) + 1
    after = {}
    value = b
    for presses in range(size):
        after[value] = presses
        value = value * a % p
    jump = pow(a, size, p)
    shown = 1
    for jumps in range(1, size + 1):
        shown = shown * jump % p
        if shown in after:
            return jumps * size - after[shown]
    return -1


def main():
    _, *machines = sys.stdin.read().splitlines()
    for machine in machines:
        print(press(*map(int, machine.split())))


main()
