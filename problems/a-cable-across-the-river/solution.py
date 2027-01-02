def main():
    l, r = map(int, input().split())
    prices = [list(map(int, input().split())) for _ in range(l)]
    best = {0: 0}
    for row in prices:
        following = {}
        for group, price in best.items():
            for house, cable in enumerate(row):
                joined = group | 1 << house
                total = price + cable
                if total < following.get(joined, 10 ** 12):
                    following[joined] = total
        best = following
    cheapest = [min(column) for column in zip(*prices)]
    print(min(
        price + sum(cheapest[house] for house in range(r) if not group >> house & 1)
        for group, price in best.items()
    ))


main()
