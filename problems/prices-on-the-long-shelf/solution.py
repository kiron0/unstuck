import sys

MOD = 1000000
SIZE = 256


def main():
    lines = sys.stdin.read().splitlines()
    n = int(lines[0].split()[0])
    prices = list(map(int, lines[1].split()))
    starts = range(0, n, SIZE)
    totals = [sum(prices[start : start + SIZE]) for start in starts]
    factors = [1] * len(starts)
    extras = [0] * len(starts)

    def clean(block):
        factor, extra = factors[block], extras[block]
        if factor != 1 or extra:
            start = block * SIZE
            prices[start : start + SIZE] = [(price * factor + extra) % MOD for price in prices[start : start + SIZE]]
            factors[block] = 1
            extras[block] = 0

    for line in lines[2:]:
        kind, a, b, *rest = map(int, line.split())
        a -= 1
        first, last = a // SIZE, (b - 1) // SIZE
        total = 0
        for block in {first, last}:
            start = max(a, block * SIZE)
            end = min(b, (block + 1) * SIZE)
            clean(block)
            if kind == 2:
                total += sum(prices[start:end])
            else:
                factor, extra = rest
                prices[start:end] = [(price * factor + extra) % MOD for price in prices[start:end]]
                totals[block] = sum(prices[block * SIZE : (block + 1) * SIZE])
        if kind == 2:
            print((total + sum(totals[first + 1 : last])) % MOD)
        else:
            factor, extra = rest
            for block in range(first + 1, last):
                totals[block] = (totals[block] * factor + SIZE * extra) % MOD
                extras[block] = (extras[block] * factor + extra) % MOD
                factors[block] = factors[block] * factor % MOD


main()
