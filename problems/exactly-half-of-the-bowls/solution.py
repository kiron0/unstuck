def main():
    n = int(input())
    bowls = list(map(int, input().split()))
    print(1 if 2 * bowls.count(min(bowls)) <= n else 2)


main()
