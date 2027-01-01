import sys


def main():
    _, *values = map(int, sys.stdin.read().split())
    jobs = sorted(zip(values[::2], values[1::2]), key=lambda job: job[1] - job[0])
    amount = 0
    for use, need in jobs:
        amount = max(amount + use, need)
    print(amount)


main()
