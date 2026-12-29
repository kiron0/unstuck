def main():
    n = int(input())
    names = list(map(int, input().split()))

    leader = lead = 0
    for name in names:
        if lead == 0:
            leader = name
        lead += 1 if name == leader else -1

    print(leader if 2 * names.count(leader) > n else 0)


main()
