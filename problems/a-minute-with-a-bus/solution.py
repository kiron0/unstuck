from math import gcd


def common(a, b):
    return a // gcd(a, b) * b


def main():
    n, a, b, c = map(int, input().split())
    pairs = [common(a, b), common(a, c), common(b, c)]
    everything = common(pairs[0], c)

    def count(m):
        single = m // a + m // b + m // c
        return single - sum(m // pair for pair in pairs) + m // everything

    low, high = 1, n * min(a, b, c)
    while low < high:
        middle = (low + high) // 2
        if count(middle) >= n:
            high = middle
        else:
            low = middle + 1
    print(low)


main()
