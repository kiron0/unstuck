import sys


def main():
    numbers = list(map(int, sys.stdin.buffer.read().split()))
    n, _, minutes, change = numbers[:4]
    streets = list(zip(numbers[4::2], numbers[5::2]))
    neighbours = [[] for _ in range(n + 1)]
    for a, b in streets:
        neighbours[a].append(b)
        neighbours[b].append(a)

    def streets_from(start):
        count = [-1] * (n + 1)
        count[start] = 0
        queue = [start]
        for square in queue:
            for following in neighbours[square]:
                if count[following] < 0:
                    count[following] = count[square] + 1
                    queue.append(following)
        return count

    from_start = streets_from(1)
    to_museum = streets_from(n)
    best = from_start[n]
    is_longer = any(best in (from_start[a] + to_museum[b], from_start[b] + to_museum[a]) for a, b in streets)
    clock = 0
    for _ in range(best + (1 if is_longer else 2)):
        changes = clock // change
        if changes % 2:
            clock = (changes + 1) * change
        clock += minutes
    print(clock)


main()
