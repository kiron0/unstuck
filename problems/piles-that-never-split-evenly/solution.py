import sys
from collections import Counter
from operator import xor


def main():
    _, *piles = map(int, sys.stdin.buffer.read().split())
    copies = Counter(piles)
    value = [0]
    for size in range(1, max(piles) + 1):
        half = (size + 1) // 2
        reached = set(map(xor, value[1:half], value[size - half + 1:][::-1]))
        own = 0
        while own in reached:
            own += 1
        value.append(own)

    total = 0
    for size in piles:
        total ^= value[size]
    moves = 0
    for size, count in copies.items():
        wanted = total ^ value[size]
        moves += count * sum(value[a] ^ value[size - a] == wanted for a in range(1, (size + 1) // 2))
    print(moves)


main()
