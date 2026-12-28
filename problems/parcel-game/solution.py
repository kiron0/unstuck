import sys


def main():
    n, q, *data = map(int, sys.stdin.buffer.read().split())
    jump = [0] + data[:n]
    at = data[n::2]
    passes = data[n + 1 :: 2]

    for bit in range(30):
        at = [jump[player] if k >> bit & 1 else player for player, k in zip(at, passes)]
        jump = [jump[middle] for middle in jump]

    print("\n".join(map(str, at)))


main()
