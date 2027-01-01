import sys


def main():
    first, *rows = sys.stdin.read().split("\n")
    _, w = map(int, first.split())
    heights = [0] * w
    beds = 0
    for row in rows:
        if not row:
            continue
        heights = [height + 1 if field == "." else 0 for height, field in zip(heights, row)]
        groups = []
        total = 0
        for height in heights:
            columns = 1
            while groups and groups[-1][0] >= height:
                higher, more = groups.pop()
                columns += more
                total -= higher * more
            groups.append((height, columns))
            total += height * columns
            beds += total
    print(beds)


main()
