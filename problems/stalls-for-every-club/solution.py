def main():
    n, m, k = map(int, input().split())
    days = list(map(int, input().split()))
    if m * k > n:
        print(-1)
        return

    def enough(today):
        clubs = run = 0
        for day in days:
            if day > today:
                run = 0
                continue
            run += 1
            if run == k:
                clubs += 1
                run = 0
        return clubs >= m

    ordered = sorted(set(days))
    low = 0
    high = len(ordered) - 1
    while low < high:
        middle = (low + high) // 2
        if enough(ordered[middle]):
            high = middle
        else:
            low = middle + 1
    print(ordered[low])


main()
