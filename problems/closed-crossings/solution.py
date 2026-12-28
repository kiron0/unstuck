import sys

M = 1_000_000_007


def main():
    h, w, n, *data = map(int, sys.stdin.buffer.read().split())
    closed = sorted((r - 1, c - 1) for r, c in zip(data[::2], data[1::2]))
    closed.append((h - 1, w - 1))

    factorial = [1] * (h + w)
    for i in range(1, h + w):
        factorial[i] = factorial[i - 1] * i % M
    inverse = [1] * (h + w)
    inverse[-1] = pow(factorial[-1], -1, M)
    for i in range(h + w - 1, 0, -1):
        inverse[i - 1] = inverse[i] * i % M

    first = []
    for row, column in closed:
        count = factorial[row + column] * inverse[row] * inverse[column]
        for (r, c), before in zip(closed, first):
            if c <= column:
                down, right = row - r, column - c
                count -= before * (factorial[down + right] * inverse[down] % M) * inverse[right]
        first.append(count % M)

    print(first[-1])


main()
