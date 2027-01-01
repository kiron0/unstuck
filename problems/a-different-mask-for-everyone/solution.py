def main():
    n = int(input())
    fans = {}
    for person in range(n):
        for mask in input().split()[1:]:
            fans.setdefault(mask, []).append(1 << person)
    mod = 1000000007
    ways = [0] * (1 << n)
    ways[0] = 1
    for group in fans.values():
        following = ways[:]
        for bit in group:
            for chosen, count in enumerate(ways):
                if count and not chosen & bit:
                    following[chosen | bit] += count
        ways = [count % mod for count in following]
    print(ways[-1])


main()
