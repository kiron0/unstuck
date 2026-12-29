import sys


def main():
    n, *data = map(int, sys.stdin.buffer.read().split())
    size = n + 1
    come = [0] + [fun * size - 1 for fun in data[:n]]
    stay = [0] * (n + 1)
    above = [0, 0] + data[n:]
    for member in range(n, 1, -1):
        boss = above[member]
        come[boss] += stay[member]
        stay[boss] += max(come[member], stay[member])

    best = max(come[1], stay[1])
    fun = -(-best // size)
    print(fun, fun * size - best)


main()
