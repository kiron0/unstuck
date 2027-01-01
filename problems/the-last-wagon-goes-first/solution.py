import sys


def main():
    n, first, k, *behind = map(int, sys.stdin.buffer.read().split())
    train = []
    while first:
        train.append(first)
        first = behind[first - 1]
    cut = n - k % n
    train = train[cut:] + train[:cut]
    following = [0] * (n + 1)
    for wagon, other in zip(train, train[1:]):
        following[wagon] = other
    print(train[0])
    print(*following[1:])


main()
