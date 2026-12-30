import sys


def main():
    data = sys.stdin.read().split()
    n, k, l = map(int, data[:3])
    path = data[3]
    muddy = [0]
    for step in path:
        muddy.append(muddy[-1] + (step == "#"))
    gains = [muddy[i] - muddy[max(0, i - l)] for i in range(1, n + 1)]
    big = n + 1

    def walk(price):
        best = [0] * l
        cost = price * big + 1
        last = 0
        for i, gain in enumerate(gains):
            mat = best[i] + gain * big - cost
            if mat > last:
                last = mat
            best.append(last)
        score = -(-last // big)
        return score, score * big - last

    low, high = 0, l
    while low < high:
        middle = (low + high) // 2
        if walk(middle)[1] <= k:
            high = middle
        else:
            low = middle + 1
    print(walk(low)[0] + low * k)


main()
