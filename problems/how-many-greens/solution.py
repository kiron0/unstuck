import sys
from itertools import accumulate


def main():
    _, *questions = map(int, sys.stdin.read().split())
    most = max(questions)
    free = list(range(most + 1))
    for p in range(2, most + 1):
        if free[p] == p:
            for i in range(p, most + 1, p):
                free[i] -= free[i] // p
    totals = list(accumulate(free))
    print("\n".join(str(2 * totals[n] - 1) for n in questions))


main()
