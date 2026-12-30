import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[:2]
    row = list(range(1, n + 1))
    pieces = [(0, n, False)]

    def write():
        books = []
        for start, end, turned in pieces:
            part = row[start:end]
            books += part[::-1] if turned else part
        return books

    def cut(first):
        for i, (start, end, turned) in enumerate(pieces):
            if first == 0:
                return i
            size = end - start
            if size > first:
                if turned:
                    pieces[i : i + 1] = [(end - first, end, True), (start, end - first, True)]
                else:
                    pieces[i : i + 1] = [(start, start + first, False), (start + first, end, False)]
                return i + 1
            first -= size
        return len(pieces)

    for move in range(m):
        if move % 300 == 299:
            row = write()
            pieces = [(0, n, False)]
        a = data[2 + 2 * move]
        b = data[3 + 2 * move]
        i = cut(a - 1)
        j = cut(b)
        pieces[i:j] = [(start, end, not turned) for start, end, turned in reversed(pieces[i:j])]

    print(*write())


main()
