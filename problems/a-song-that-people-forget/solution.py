def main():
    n, wait, keep = map(int, input().split())
    mod = 1000000007
    learned = [0, 1]
    teachers = 0
    for day in range(2, n + 1):
        if day > wait:
            teachers += learned[day - wait]
        if day > keep:
            teachers -= learned[day - keep]
        teachers %= mod
        learned.append(teachers)
    print(sum(learned[-keep:]) % mod)


main()
