import sys


def main():
    n, m, *lines = map(int, sys.stdin.buffer.read().split())

    coming = [[] for _ in range(n + 1)]
    left = [0] * (n + 1)
    for a, b in zip(lines[::2], lines[1::2]):
        coming[b].append(a)
        left[a] += 1

    result = ["D"] * (n + 1)
    queue = [island for island in range(1, n + 1) if left[island] == 0]
    for island in queue:
        result[island] = "L"
    for island in queue:
        lost = result[island] == "L"
        for start in coming[island]:
            if result[start] != "D":
                continue
            if lost:
                result[start] = "W"
                queue.append(start)
                continue
            left[start] -= 1
            if left[start] == 0:
                result[start] = "L"
                queue.append(start)

    print("".join(result[1:]))


main()
