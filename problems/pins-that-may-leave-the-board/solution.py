import sys


def main():
    n, *values = map(int, sys.stdin.read().split())
    parents = {}

    def find(item):
        while parents[item] != item:
            parents[item] = parents[parents[item]]
            item = parents[item]
        return item

    joins = 0
    for row, column in zip(values[::2], values[1::2]):
        a = row * 2
        b = column * 2 + 1
        parents.setdefault(a, a)
        parents.setdefault(b, b)
        first = find(a)
        second = find(b)
        if first != second:
            parents[first] = second
            joins += 1

    print(n - len(parents) + joins)


main()
