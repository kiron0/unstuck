import sys


def main():
    t, k, *data = map(int, sys.stdin.buffer.read().split())
    amounts = data[:k]
    tins = data[k : k + t]

    grundy = []
    for size in range(max(tins) + 1):
        reached = {grundy[size - amount] for amount in amounts if amount <= size}
        value = 0
        while value in reached:
            value += 1
        grundy.append(value)

    everything = 0
    for tin in tins:
        everything ^= grundy[tin]

    wins = 0
    for tin in tins:
        others = everything ^ grundy[tin]
        for amount in amounts:
            if amount <= tin and grundy[tin - amount] == others:
                wins += 1

    print(wins)


main()
