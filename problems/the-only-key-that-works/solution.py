import sys


def main():
    digit, k = map(int, sys.stdin.read().split())
    rest = 0
    for presses in range(1, k + 1):
        rest = (rest * 10 + digit) % k
        if rest == 0:
            print(presses)
            return
    print(-1)


main()
