import sys


def main():
    _, *gates = map(int, sys.stdin.read().split())
    groups = []
    ending = 0
    total = 0
    for gate in gates:
        width = 1
        while groups and groups[-1][0] >= gate:
            height, count = groups.pop()
            ending -= height * count
            width += count
        groups.append((gate, width))
        ending += gate * width
        total += ending
    print(total)


main()
