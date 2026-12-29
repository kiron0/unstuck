import sys


def main():
    n, limit, *weights = map(int, sys.stdin.read().split())
    size = limit + 1
    best = [size]
    boxes = [(1 << box, weight) for box, weight in enumerate(weights)]
    for number in range(1, 1 << n):
        result = size * (n + 2)
        for bit, weight in boxes:
            if number & bit:
                before = best[number ^ bit]
                last = before % size
                if last + weight <= limit:
                    before += weight
                else:
                    before += size - last + weight
                if before < result:
                    result = before
        best.append(result)
    print(best[-1] // size, best[-1] % size)


main()
