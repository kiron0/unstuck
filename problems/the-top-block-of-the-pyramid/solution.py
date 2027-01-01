import sys


def main():
    n, *row = map(int, sys.stdin.buffer.read().split())
    steps = n - 1
    top = 0
    i = steps
    while True:
        top ^= row[i]
        if i == 0:
            break
        i = (i - 1) & steps
    print(top)


main()
