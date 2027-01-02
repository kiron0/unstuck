def main():
    n, m = map(int, input().split())
    balance = [0] * n
    for _ in range(m):
        a, b, coins = map(int, input().split())
        balance[a - 1] += coins
        balance[b - 1] -= coins
    balance = [value for value in balance if value]
    size = len(balance)
    sums = [0] * (1 << size)
    groups = [0] * (1 << size)
    for team in range(1, 1 << size):
        lowest = team & -team
        sums[team] = sums[team ^ lowest] + balance[lowest.bit_length() - 1]
        most = max(groups[team ^ 1 << i] for i in range(size) if team >> i & 1)
        groups[team] = most + (sums[team] == 0)
    print(size - groups[-1])


main()
