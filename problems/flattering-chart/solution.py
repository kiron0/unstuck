from itertools import accumulate


def main():
    n, k = map(int, input().split())
    sales = list(map(int, input().split()))

    def works(guess):
        total = list(accumulate((1 if value >= guess else -1 for value in sales), initial=0))
        lowest = n
        for start, end in zip(total, total[k:]):
            if start < lowest:
                lowest = start
            if end > lowest:
                return True
        return False

    ordered = sorted(sales)
    good, bad = 0, n
    while bad - good > 1:
        middle = (good + bad) // 2
        if works(ordered[middle]):
            good = middle
        else:
            bad = middle

    print(ordered[good])


main()
