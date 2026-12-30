import sys
from collections import Counter


def main():
    n, *robots = map(int, sys.stdin.buffer.read().split())
    primes = [p for p in range(2, 1000) if all(p % i for i in range(2, int(p**0.5) + 1))]
    parent = {}

    def find(item):
        while parent[item] != item:
            parent[item] = parent[parent[item]]
            item = parent[item]
        return item

    counts = Counter(robots)
    alone = counts.pop(1, 0)
    first = {}
    for number in counts:
        rest = number
        root = None
        for prime in primes:
            if prime * prime > rest:
                break
            if rest % prime:
                continue
            while rest % prime == 0:
                rest //= prime
            top = find(parent.setdefault(prime, prime))
            if root is None:
                root = top
            else:
                parent[top] = root
        if rest > 1:
            top = find(parent.setdefault(rest, rest))
            if root is None:
                root = top
            else:
                parent[top] = root
        first[number] = root

    sizes = Counter()
    for number, count in counts.items():
        sizes[find(first[number])] += count
    print(len(sizes) + alone, max(max(sizes.values(), default=0), min(alone, 1)))


main()
