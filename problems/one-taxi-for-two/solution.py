import sys
from heapq import heappop, heappush


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    near = [[] for _ in range(n + 1)]
    for i in range(5, len(data), 3):
        a, b, price = data[i : i + 3]
        near[a].append((b, price))
        near[b].append((a, price))
    totals = [0] * (n + 1)
    for start in data[2:5]:
        prices = [float("inf")] * (n + 1)
        prices[start] = 0
        waiting = [(0, start)]
        while waiting:
            price, place = heappop(waiting)
            if price > prices[place]:
                continue
            for other, more in near[place]:
                if price + more < prices[other]:
                    prices[other] = price + more
                    heappush(waiting, (price + more, other))
        totals = [total + price for total, price in zip(totals, prices)]
    cheapest = min(totals[1:])
    print(cheapest, totals.index(cheapest, 1))


main()
