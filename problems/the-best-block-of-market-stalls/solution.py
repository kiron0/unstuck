import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    rows = [data[2 + i * m : 2 + (i + 1) * m] for i in range(n)]
    best = min(data[2:]) - 1
    places = 0
    for top in range(n):
        sums = [0] * m
        for bottom in range(top, n):
            sums = [one + other for one, other in zip(sums, rows[bottom])]
            height = bottom - top + 1
            money = 0
            start = 0
            for i, value in enumerate(sums):
                if money <= 0:
                    money = value
                    start = i
                else:
                    money += value
                if money >= best:
                    size = (i - start + 1) * height
                    if money > best or size < places:
                        best = money
                        places = size
    print(best, places)


main()
