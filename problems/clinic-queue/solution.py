import sys
from fractions import Fraction


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]

    groups = {}
    for i in range(n):
        patient = (data[1 + 2 * i], data[2 + 2 * i])
        groups[patient] = groups.get(patient, 0) + 1

    now = total = 0
    for time, worry in sorted(groups, key=lambda p: Fraction(p[0], p[1])):
        for _ in range(groups[time, worry]):
            now += time
            total += now * worry

    print(total)


main()
