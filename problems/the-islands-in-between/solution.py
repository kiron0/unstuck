import sys


def main():
    n, _, *ends = map(int, sys.stdin.buffer.read().split())
    ferries = [[] for _ in range(n + 1)]
    for one, other in zip(ends[::2], ends[1::2]):
        ferries[one].append(other)
        ferries[other].append(one)

    entered = [0] * (n + 1)
    before = [0] * (n + 1)
    left = [iter(line) for line in ferries]
    order = []
    island = 1
    while island:
        if not entered[island]:
            order.append(island)
            entered[island] = len(order)
        for next in left[island]:
            if not entered[next]:
                before[next] = island
                island = next
                break
        else:
            island = before[island]

    high = [0] * (n + 1)
    needed = set()
    branches = 0
    for island in reversed(order):
        lowest = entered[island]
        for next in ferries[island]:
            value = high[next] if before[next] == island else entered[next]
            if value < lowest:
                lowest = value
        high[island] = lowest
        if before[island] == 1:
            branches += 1
        elif before[island] and lowest >= entered[before[island]]:
            needed.add(before[island])
    if branches > 1:
        needed.add(1)
    print(len(needed))
    if needed:
        print(*sorted(needed))


main()
