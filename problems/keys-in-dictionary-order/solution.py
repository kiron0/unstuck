import sys


def branch(start, n):
    size = 0
    end = start + 1
    while start <= n:
        size += min(n + 1, end) - start
        start *= 10
        end *= 10
    return size


def find(n, k):
    key = 1
    left = k - 1
    while left > 0:
        size = branch(key, n)
        if size <= left:
            left -= size
            key += 1
        else:
            left -= 1
            key *= 10
    return key


def main():
    _, *numbers = map(int, sys.stdin.read().split())
    print("\n".join(str(find(n, k)) for n, k in zip(numbers[::2], numbers[1::2])))


main()
