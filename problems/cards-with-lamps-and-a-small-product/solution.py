def main():
    p = int(input())
    mod = 1000000007
    top = 2**p - 1
    pairs = 2 ** (p - 1) - 1
    print(top * pow(top - 1, pairs, mod) % mod)


main()
