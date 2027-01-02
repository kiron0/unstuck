def main():
    n, k, stones = map(int, input().split())

    def side(first, piles):
        slope = min(first, piles)
        return slope * (2 * first - slope + 1) // 2 + piles - slope

    works, too_high = 1, stones + 1
    while too_high - works > 1:
        height = (works + too_high) // 2
        if height + side(height - 1, k - 1) + side(height - 1, n - k) <= stones:
            works = height
        else:
            too_high = height
    print(works)


main()
