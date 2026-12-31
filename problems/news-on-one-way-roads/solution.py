import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    roads = [(a - 1, b - 1, price) for a, b, price in zip(data[2::3], data[3::3], data[4::3])]
    never = 10**12
    capital = 0
    total = 0
    while True:
        cheapest = [never] * n
        source = [0] * n
        for a, b, price in roads:
            if price < cheapest[b]:
                cheapest[b] = price
                source[b] = a
        cheapest[capital] = 0
        total += sum(cheapest)
        if total >= never:
            print(-1)
            return

        names = [-1] * n
        seen = [-1] * n
        count = 0
        for start in range(n):
            town = start
            while town != capital and names[town] < 0 and seen[town] != start:
                seen[town] = start
                town = source[town]
            if town == capital or names[town] >= 0:
                continue
            while names[town] < 0:
                names[town] = count
                town = source[town]
            count += 1
        if not count:
            print(total)
            return

        for town in range(n):
            if names[town] < 0:
                names[town] = count
                count += 1
        roads = [(names[a], names[b], price - cheapest[b]) for a, b, price in roads if names[a] != names[b]]
        n = count
        capital = names[capital]


main()
