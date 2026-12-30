import sys


def main():
    lines = sys.stdin.buffer.read().split(b"\n")
    r, c, q = map(int, lines[0].split())
    blocks = [[0] * (c + 1) for _ in range(r + 1)]
    counts = [[0] * (c + 1) for _ in range(r + 1)]

    ups = [[] for _ in range(max(r, c) + 1)]
    downs = [[] for _ in range(max(r, c) + 1)]
    for i in range(1, max(r, c) + 1):
        downs[i] = [i] + downs[i & (i - 1)]
    for i in range(max(r, c), 0, -1):
        above = i + (i & -i)
        ups[i] = [i] + (ups[above] if above < len(ups) else [])

    def between(top, bottom, columns):
        total = 0
        for y in downs[bottom]:
            row = blocks[y]
            for x in columns:
                total += row[x]
        for y in downs[top - 1]:
            row = blocks[y]
            for x in columns:
                total -= row[x]
        return total

    answers = []
    for line in lines[1 : q + 1]:
        kind, first, second, third, *rest = map(int, line.split())
        if kind == 1:
            more = third - counts[first][second]
            counts[first][second] = third
            for y in ups[first]:
                if y > r:
                    break
                row = blocks[y]
                for x in ups[second]:
                    if x > c:
                        break
                    row[x] += more
        else:
            answers.append(between(first, third, downs[rest[0]]) - between(first, third, downs[second - 1]))
    print("\n".join(map(str, answers)))


main()
