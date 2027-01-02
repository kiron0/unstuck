import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, c, k = map(int, lines[0].split())
    colours = list(map(int, lines[1].split()))
    never = float("inf")
    table = [[never] * (c + 1) for _ in range(k + 1)]
    table[0][0] = 0
    for hut in range(n):
        prices = [0] + list(map(int, lines[hut + 2].split()))
        options = range(1, c + 1)
        if colours[hut]:
            options = [colours[hut]]
            prices = [0] * (c + 1)
        following = [[never] * (c + 1)]
        for groups in range(1, k + 1):
            before = table[groups - 1]
            same = table[groups]
            best = min(before)
            cheapest = before.index(best)
            second = min(before[:cheapest] + before[cheapest + 1:])
            row = [never] * (c + 1)
            for colour in options:
                other = second if colour == cheapest else best
                row[colour] = prices[colour] + min(same[colour], other)
            following.append(row)
        table = following
    answer = min(table[k])
    print(-1 if answer == never else answer)


main()
