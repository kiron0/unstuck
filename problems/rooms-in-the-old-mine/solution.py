import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    most = [[0]] + [[0, amount] for amount in data[1 : n + 1]]
    front = [0, 0] + data[n + 1 :]
    for room in range(n, 1, -1):
        branch = most[room]
        old = most[front[room]]
        joined = old + [0] * (len(branch) - 1)
        for i in range(1, len(old)):
            base = old[i]
            for k, amount in enumerate(branch, i):
                if base + amount > joined[k]:
                    joined[k] = base + amount
        most[front[room]] = joined
        most[room] = []
    print(*most[1][1:])


main()
