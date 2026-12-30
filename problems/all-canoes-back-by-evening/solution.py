def main():
    n, k = map(int, input().split())
    out = n // 2 - input().count("o")
    if n % 2 or out < 0:
        print(0)
        return
    prime = 1000000007
    rest = n - k

    def choose(count):
        if count < 0:
            return 0
        above = below = 1
        for i in range(1, count + 1):
            above = above * (rest - count + i) % prime
            below = below * i % prime
        return above * pow(below, -1, prime)

    print((choose(out) - choose(out - 1)) % prime)


main()
