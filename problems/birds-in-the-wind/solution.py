import sys


def main():
    n, *above = map(int, sys.stdin.buffer.read().split())
    above = [0, 0] + above
    parts = [[] for _ in range(n + 1)]
    birds = [1] * (n + 1)
    shapes = {}
    largest = 0
    for bird in range(n, 0, -1):
        key = tuple(sorted(parts[bird]))
        parts[bird] = []
        if key in shapes:
            largest = max(largest, birds[bird])
        else:
            shapes[key] = len(shapes)
        parts[above[bird]].append(shapes[key])
        birds[above[bird]] += birds[bird]
    print(len(shapes), largest)


main()
