import sys


def check(log):
    low = high = 0
    for mark in log:
        if mark == "+":
            low += 1
            high += 1
        elif mark == "-":
            low -= 1
            high -= 1
        else:
            low -= 1
            high += 1
        if high < 0:
            return "no"
        if low < 0:
            low = 0
    return "no" if low else "yes"


def main():
    _, *logs = sys.stdin.read().split()
    print("\n".join(map(check, logs)))


main()
