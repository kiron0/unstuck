def main():
    n = int(input())
    argue = [list(map(int, input().split())) for _ in range(n)]

    unreachable = float("inf")
    best = [unreachable] * (1 << n)
    best[0] = 0
    for mask in range((1 << n) - 1):
        if best[mask] == unreachable:
            continue
        first = 0
        while mask >> first & 1:
            first += 1
        for other in range(first + 1, n):
            if mask >> other & 1:
                continue
            after = mask | 1 << first | 1 << other
            best[after] = min(best[after], best[mask] + argue[first][other])

    print(best[-1])


main()
