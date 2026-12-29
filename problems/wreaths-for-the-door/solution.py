from collections import Counter
from math import gcd


def main():
    prime = 1000000007
    n, k = map(int, input().split())
    turns = Counter(gcd(turn, n) for turn in range(n))
    total = sum(count * pow(k, circles, prime) for circles, count in turns.items())
    print(total * pow(n, -1, prime) % prime)


main()
