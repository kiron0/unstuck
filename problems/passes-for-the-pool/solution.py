import sys


def main():
    n, k, *numbers = map(int, sys.stdin.buffer.read().split())
    days = numbers[:n]
    kinds = [[length, price, 0] for length, price in zip(numbers[n::2], numbers[n + 1::2])]
    cost = [0]
    for day in days:
        best = None
        for kind in kinds:
            length, price, first = kind
            while days[first] <= day - length:
                first += 1
            kind[2] = first
            total = cost[first] + price
            if best is None or total < best:
                best = total
        cost.append(best)
    print(cost[n])


main()
