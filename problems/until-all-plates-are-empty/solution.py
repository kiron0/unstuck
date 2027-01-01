import sys


def main():
    n, *plates = map(int, sys.stdin.read().split())
    mod = 998244353
    ones, twos, threes = (plates.count(size) for size in (1, 2, 3))
    inverse = [0] + [pow(i, -1, mod) for i in range(1, n + 1)]

    layer = []
    for c in range(threes + 1):
        before, layer = layer, []
        for b in range(n - c + 1):
            row = []
            last = 0
            for a in range(n - c - b + 1):
                total = n + a * last
                if b:
                    total += b * layer[b - 1][a + 1]
                if c:
                    total += c * before[b + 1][a]
                last = total * inverse[a + b + c] % mod
                row.append(last)
            layer.append(row)
    print(layer[twos][ones])


main()
