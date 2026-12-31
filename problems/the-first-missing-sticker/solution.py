import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    ends = [[] for _ in range(n + 1)]
    for i in range(q):
        ends[data[n + 3 + 2 * i]].append((data[n + 2 + 2 * i], i))
    size = 1
    while size < n + 2:
        size *= 2
    last = [0] * (2 * size)
    answers = [0] * q
    for place in range(1, n + 1):
        sticker = data[place + 1]
        if sticker <= n:
            node = size + sticker - 1
            last[node] = place
            while node > 1:
                low = min(last[node], last[node ^ 1])
                node >>= 1
                if last[node] == low:
                    break
                last[node] = low
        for start, i in ends[place]:
            node = 1
            while node < size:
                node *= 2
                if last[node] >= start:
                    node += 1
            answers[i] = node - size + 1
    print("\n".join(map(str, answers)))


main()
