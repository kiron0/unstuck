import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    stamps = data[2]
    after = [[] for _ in range(n)]
    waiting = [0] * n
    for a, b in zip(map(int, data[3::2]), map(int, data[4::2])):
        after[a - 1].append(b - 1)
        waiting[b - 1] += 1

    best = [None] * n
    order = [hut for hut in range(n) if waiting[hut] == 0]
    answer = 0
    for hut in order:
        counts = best[hut] or [0] * 26
        best[hut] = None
        letter = ord(stamps[hut]) - 97
        counts[letter] += 1
        answer = max(answer, counts[letter])
        for other in after[hut]:
            best[other] = list(map(max, best[other], counts)) if best[other] else counts[:]
            waiting[other] -= 1
            if waiting[other] == 0:
                order.append(other)
    print(answer if len(order) == n else -1)


main()
