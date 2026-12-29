import sys


def main():
    _, *data = map(int, sys.stdin.read().split())
    people = sorted(zip(data[::2], data[1::2]), key=lambda person: (-person[0], person[1]))
    line = []
    for height, front in people:
        line.insert(front, height)
    print(*line)


main()
