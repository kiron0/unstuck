import sys


def main():
    n, m, _, *numbers = map(int, sys.stdin.buffer.read().split())
    wishes = [[] for _ in range(n + 1)]
    for rider, horse in zip(numbers[::2], numbers[1::2]):
        wishes[rider].append(horse)

    horse_of = [0] * (n + 1)
    rider_of = [0] * (m + 1)
    pairs = 0
    while True:
        level = [-1] * (n + 1)
        queue = [rider for rider in range(1, n + 1) if not horse_of[rider]]
        starts = queue[:]
        for rider in queue:
            level[rider] = 0
        for rider in queue:
            for horse in wishes[rider]:
                other = rider_of[horse]
                if other and level[other] < 0:
                    level[other] = level[rider] + 1
                    queue.append(other)

        at = [0] * (n + 1)
        found = 0
        for start in starts:
            chain = [start]
            while chain:
                rider = chain[-1]
                if at[rider] == len(wishes[rider]):
                    chain.pop()
                    continue
                other = rider_of[wishes[rider][at[rider]]]
                at[rider] += 1
                if not other:
                    for changed in chain:
                        horse_of[changed] = wishes[changed][at[changed] - 1]
                        rider_of[horse_of[changed]] = changed
                    found += 1
                    break
                if level[other] == level[rider] + 1:
                    chain.append(other)
        if not found:
            break
        pairs += found
    print(pairs)


main()
