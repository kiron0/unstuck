import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))

    rest = one = two = 0
    for tip in data[1 : 1 + data[0]]:
        rest, one, two = max(rest, one, two), rest + tip, one + tip

    print(max(rest, one, two))


main()
