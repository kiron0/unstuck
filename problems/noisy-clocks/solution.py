from math import gcd


def main():
    n, k = map(int, input().split())
    clocks = list(map(int, input().split()))

    def add_clock(first, every):
        noisy = 0
        for i in range(first, k):
            together = every // gcd(every, clocks[i]) * clocks[i]
            if together <= n:
                noisy += n // together - add_clock(i + 1, together)
        return noisy

    print(add_clock(0, 1))


main()
