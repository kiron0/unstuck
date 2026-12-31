import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    cables = list(zip(data[2::3], data[3::3], data[4::3]))
    above = list(range(n + 1))
    size = [1] * (n + 1)
    prices = [10**9] * (n + 1)

    def head(village):
        while above[village] != village:
            village = above[village]
        return village

    total = 0
    for a, b, price in sorted(cables, key=lambda cable: cable[2]):
        a = head(a)
        b = head(b)
        if a == b:
            continue
        if size[a] < size[b]:
            a, b = b, a
        above[b] = a
        size[a] += size[b]
        prices[b] = price
        total += price

    answers = []
    for a, b, price in cables:
        most = 0
        while a != b:
            if prices[a] <= prices[b]:
                most = prices[a]
                a = above[a]
            else:
                most = prices[b]
                b = above[b]
        answers.append(total - most + price)
    print("\n".join(map(str, answers)))


main()
