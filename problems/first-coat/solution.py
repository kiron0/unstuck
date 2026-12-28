import sys


def main():
    n, q, *ways = map(int, sys.stdin.buffer.read().split())
    after = list(range(n + 2))

    def find(board):
        while after[board] != board:
            after[board] = after[after[board]]
            board = after[board]
        return board

    painter = [0] * (n + 2)
    for i in range(q):
        end = ways[2 * i + 1]
        board = find(ways[2 * i])
        while board <= end:
            painter[board] = i + 1
            after[board] = board + 1
            board = find(board + 1)

    print(*painter[1 : n + 1])


main()
