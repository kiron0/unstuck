import sys


def main():
    n, w, *people = map(int, sys.stdin.buffer.read().split())
    people.sort()

    light, heavy = 0, n - 1
    pairs = 0
    while light < heavy:
        if people[light] + people[heavy] > w:
            heavy -= 1
        else:
            pairs += heavy - light
            light += 1

    print(pairs)


main()
