def main():
    a, n, m = map(int, input().split())
    if a == 1:
        print(n % m)
        return
    large = (a - 1) * m
    print((pow(a, n, large) - 1) % large // (a - 1))


main()
