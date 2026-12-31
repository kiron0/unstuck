import sys


def main():
    h, w, k, *maze = sys.stdin.read().split()
    h, w, k = int(h), int(w), int(k)
    width = w + 1
    cost = [int(field == "#") for line in maze for field in line + "."]
    most = [-1] * (width * (h + 1))
    for row in range(h + 1):
        most[row * width + w] = k
    for column in range(width):
        most[h * width + column] = k
    goal = (h - 1) * width + w - 1
    most[0] = k

    wave = [(0, k)]
    steps = 0
    while wave and most[goal] < 0:
        ahead = []
        for place, left in wave:
            for field in (place + 1, place + width, place - 1, place - width):
                if most[field] >= left:
                    continue
                cuts = left - cost[field]
                if cuts > most[field]:
                    most[field] = cuts
                    ahead.append((field, cuts))
        wave = ahead
        steps += 1
    print(steps if most[goal] >= 0 else -1)


main()
