import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    outgoing = [[] for _ in range(n + 1)]
    goal = []
    is_open = []
    for a, b in zip(data[2::2], data[3::2]):
        outgoing[a].append(len(goal))
        outgoing[b].append(len(goal) + 1)
        goal += [b, a]
        is_open += [True, False]

    def send():
        came = [None] * (n + 1)
        came[1] = -1
        waiting = [1]
        for castle in waiting:
            for road in outgoing[castle]:
                other = goal[road]
                if is_open[road] and came[other] is None:
                    came[other] = road
                    waiting.append(other)
            if came[n] is not None:
                break
        if came[n] is None:
            return False
        castle = n
        while castle != 1:
            road = came[castle]
            is_open[road] = False
            is_open[road ^ 1] = True
            castle = goal[road ^ 1]
        return True

    messengers = 0
    while send():
        messengers += 1
    print(messengers)


main()
