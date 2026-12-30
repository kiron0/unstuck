import sys


def main():
    n, *data = map(int, sys.stdin.read().split())
    size = 1 << n
    table = [0] * size
    for guest in range(n):
        bit = 1 << guest
        likes = [0]
        for other in range(guest):
            value = data[guest * n + other]
            likes += [mood + value for mood in likes]
        for group in range(bit):
            table[bit | group] = table[group] + likes[group]

    best = [0] * size
    for group in range(1, size):
        top = 1 << group.bit_length() - 1
        rest = group ^ top
        part = rest
        mood = table[group]
        while part:
            part = (part - 1) & rest
            new = table[part | top] + best[rest ^ part]
            if new > mood:
                mood = new
        best[group] = mood
    print(best[-1])


main()
