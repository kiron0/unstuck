import sys


def main():
    n, *values = map(int, sys.stdin.read().split())
    top = [0] + values[:n]
    trails = list(zip(values[n::2], values[n + 1::2]))
    trails.sort(key=lambda trail: max(top[trail[0]], top[trail[1]]))
    group = list(range(n + 1))
    many = [1] * (n + 1)

    def find(hut):
        while group[hut] != hut:
            group[hut] = group[group[hut]]
            hut = group[hut]
        return hut

    pairs = 0
    for a, b in trails:
        high, low = find(a), find(b)
        if top[high] < top[low]:
            high, low = low, high
        if top[high] == top[low]:
            pairs += many[high] * many[low]
            many[high] += many[low]
        group[low] = high
    print(pairs)


main()
