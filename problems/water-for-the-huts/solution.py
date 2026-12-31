import sys
from heapq import heapify, heappop, heappush


def spread(prices, links, none):
    heap = [(price, place) for place, price in enumerate(prices) if price < none]
    heapify(heap)
    while heap:
        price, place = heappop(heap)
        if price > prices[place]:
            continue
        for following, cost in links[place]:
            if price + cost < prices[following]:
                prices[following] = price + cost
                heappush(heap, (price + cost, following))


def main():
    rows = [list(map(int, line.split())) for line in sys.stdin.read().strip().split("\n")]
    n, _, k = rows[0]
    huts = rows[1]
    links = [[] for _ in range(n + 1)]
    for a, b, cost in rows[2:]:
        links[a].append((b, cost))
        links[b].append((a, cost))

    none = 10**15
    full = (1 << (k - 1)) - 1
    table = [[none] * (n + 1) for _ in range(full + 1)]
    for i in range(k - 1):
        table[1 << i][huts[i]] = 0
    for group in range(1, full + 1):
        part = (group - 1) & group
        while part > group - part:
            pairs = zip(table[group], table[part], table[group - part])
            table[group] = [old if old < one + other else one + other for old, one, other in pairs]
            part = (part - 1) & group
        spread(table[group], links, none)
    print(table[full][huts[k - 1]])


main()
