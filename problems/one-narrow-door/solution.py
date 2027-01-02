from collections import deque


def main():
    n = int(input())
    arrival = list(map(int, input().split()))
    direction = list(map(int, input().split()))
    lines = [deque(), deque()]
    for person in range(n):
        lines[direction[person]].append(person)
    passed = [0] * n
    time = 0
    last = 1
    for _ in range(n):
        ready = [bool(line) and arrival[line[0]] <= time for line in lines]
        if not any(ready):
            time = min(arrival[line[0]] for line in lines if line)
            ready = [bool(line) and arrival[line[0]] <= time for line in lines]
            last = 1
        if not ready[last]:
            last = 1 - last
        passed[lines[last].popleft()] = time
        time += 1
    print(*passed)


main()
