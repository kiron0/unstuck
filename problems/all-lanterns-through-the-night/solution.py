def main():
    n, _ = map(int, input().split())
    batteries = sorted(map(int, input().split()))
    total = sum(batteries)
    while batteries[-1] > total // n:
        total -= batteries.pop()
        n -= 1
    print(total // n)


main()
