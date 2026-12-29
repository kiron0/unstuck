import sys


def main():
    lines = [list(map(int, line.split())) for line in sys.stdin.read().strip().split("\n")]
    n, m = lines[0]
    cheapest = {}
    for price, _, *languages in lines[1:]:
        speaks = sum(1 << (language - 1) for language in languages)
        cheapest[speaks] = min(price, cheapest.get(speaks, price))
    helpers = [[] for _ in range(m)]
    for speaks, price in cheapest.items():
        for language in range(m):
            if speaks >> language & 1:
                helpers[language].append((speaks, price))

    full = (1 << m) - 1
    best = [float("inf")] * (full + 1)
    best[0] = 0
    for covered in range(full):
        price_so_far = best[covered]
        if price_so_far == float("inf"):
            continue
        first = (~covered & (covered + 1)).bit_length() - 1
        for speaks, price in helpers[first]:
            joined = covered | speaks
            if price_so_far + price < best[joined]:
                best[joined] = price_so_far + price
    print(-1 if best[full] == float("inf") else best[full])


main()
