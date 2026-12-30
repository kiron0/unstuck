import sys
from heapq import heappop, heappush


def main():
    n, m, tank, *data = map(int, sys.stdin.buffer.read().split())
    prices = data[:n]
    near = [[] for _ in range(n)]
    for i in range(n, n + 3 * m, 3):
        one, other, need = data[i] - 1, data[i + 1] - 1, data[i + 2]
        near[one].append((need, other))
        near[other].append((need, one))
    for roads in near:
        roads.sort()

    done = [[False] * (tank + 1) for _ in range(n)]
    open_states = [(0, 0, 0)]
    while open_states:
        cost, village, litres = heappop(open_states)
        if done[village][litres]:
            continue
        done[village][litres] = True
        if village == n - 1:
            print(cost)
            return
        if litres < tank:
            heappush(open_states, (cost + prices[village], village, litres + 1))
        for need, other in near[village]:
            if need > litres:
                break
            if not done[other][litres - need]:
                heappush(open_states, (cost, other, litres - need))
    print(-1)


main()
