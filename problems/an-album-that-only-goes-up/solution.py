def main():
    n = int(input())
    heights = list(map(int, input().split()))
    mod = 1000000007
    ranks = {height: i + 1 for i, height in enumerate(sorted(set(heights)))}
    tree = [0] * (n + 1)
    total = 0
    for height in heights:
        rank = ranks[height]
        ending = 1
        i = rank - 1
        while i > 0:
            ending += tree[i]
            i &= i - 1
        ending %= mod
        i = rank
        while i <= n:
            tree[i] += ending
            i += i & -i
        total += ending
    print(total % mod)


main()
