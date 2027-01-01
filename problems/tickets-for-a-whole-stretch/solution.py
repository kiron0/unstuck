import sys
from heapq import heappop, heappush


def main():
    n, q, start, *values = map(int, sys.stdin.read().split())
    size = 1
    while size < n:
        size *= 2
    links = [[] for _ in range(size * 3)]

    def upper(block):
        return block + size * 2 if block < size else block

    def blocks(left, right):
        low = left - 1 + size
        high = right + size
        while low < high:
            if low % 2:
                yield low
                low += 1
            if high % 2:
                high -= 1
                yield high
            low >>= 1
            high >>= 1

    for block in range(1, size):
        for half in (block * 2, block * 2 + 1):
            links[block].append((half, 0))
            links[upper(half)].append((upper(block), 0))

    for i in range(0, q * 5, 5):
        form, town, left, right, price = values[i:i + 5]
        town += size - 1
        for block in blocks(left, right):
            if form == 1:
                links[town].append((block, price))
            else:
                links[upper(block)].append((town, price))

    prices = [float("inf")] * (size * 3)
    prices[start + size - 1] = 0
    waiting = [(0, start + size - 1)]
    while waiting:
        price, place = heappop(waiting)
        if price > prices[place]:
            continue
        for target, cost in links[place]:
            total = price + cost
            if total < prices[target]:
                prices[target] = total
                heappush(waiting, (total, target))

    print(*(price if price < float("inf") else -1 for price in prices[size:size + n]))


main()
