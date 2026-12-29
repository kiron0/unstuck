def main():
    input()
    stalls = list(map(int, input().split()))

    best = worst = stalls[0]
    high = low = 0
    for money in stalls:
        high = high + money if high > 0 else money
        low = low + money if low < 0 else money
        if high > best:
            best = high
        if low < worst:
            worst = low

    print(best if best < 0 else max(best, sum(stalls) - worst))


main()
