import sys


def main():
    words = sys.stdin.read().split()[1:]
    points = {}
    endings = [0]
    pairs = 0
    for word in words:
        point = 0
        for step in zip(word, reversed(word)):
            key = (point, step)
            if key not in points:
                points[key] = len(endings)
                endings.append(0)
            point = points[key]
            pairs += endings[point]
        endings[point] += 1
    print(pairs)


main()
