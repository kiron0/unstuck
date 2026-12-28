import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    pipes = [(price, 0, hut) for hut, price in enumerate(data[2 : n + 2], 1)]
    pipes += zip(data[n + 4 :: 3], data[n + 2 :: 3], data[n + 3 :: 3])
    pipes.sort()

    leader = list(range(n + 1))

    def find(hut):
        while leader[hut] != hut:
            leader[hut] = leader[leader[hut]]
            hut = leader[hut]
        return hut

    total = 0
    for price, a, b in pipes:
        a, b = find(a), find(b)
        if a != b:
            leader[a] = b
            total += price

    print(total)


main()
