import sys


def main():
    strip, place = sys.stdin.read().split()
    left = int(place)
    n = len(strip)
    size = n + 200
    ranks = [ord(letter) for letter in strip]
    half = 1
    while True:
        keys = [a * size + b for a, b in zip(ranks, ranks[half:] + [0] * min(half, n))]
        order = sorted(range(n), key=keys.__getitem__)
        kinds = 0
        before = -1
        for rest in order:
            if keys[rest] != before:
                kinds += 1
                before = keys[rest]
            ranks[rest] = kinds
        if kinds == n:
            break
        half *= 2

    shared = [0] * n
    same = 0
    text = strip + "-"
    for rest in range(n):
        i = ranks[rest] - 1
        if i == 0:
            same = 0
            continue
        other = order[i - 1]
        while max(rest, other) + same < n and text[rest + same] == text[other + same]:
            same += 1
        shared[i] = same
        if same:
            same -= 1

    for rest, common in zip(order, shared):
        fresh = n - rest - common
        if left <= fresh:
            print(strip[rest : rest + common + left])
            return
        left -= fresh
    print("-")


main()
