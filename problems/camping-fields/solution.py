import sys


def main():
    first, second, *events = sys.stdin.read().strip().split("\n")
    n = int(first.split()[0])
    size = 1
    while size < n:
        size *= 2

    most = [-1] * (2 * size)
    most[size : size + n] = map(int, second.split())
    for node in range(size - 1, 0, -1):
        most[node] = max(most[2 * node], most[2 * node + 1])

    def add(leaf, places):
        most[leaf] += places
        value = most[leaf]
        node = leaf
        while node > 1:
            other = most[node ^ 1]
            if other > value:
                value = other
            node >>= 1
            most[node] = value

    stays = []
    answers = []
    for event in events:
        value = int(event[2:])
        if event[0] == "-":
            add(*stays[value - 1])
            continue
        if most[1] < value:
            stays.append((0, 0))
            answers.append(0)
            continue
        node = 1
        while node < size:
            node *= 2
            if most[node] < value:
                node += 1
        add(node, -value)
        stays.append((node, value))
        answers.append(node - size + 1)

    print("\n".join(map(str, answers)))


main()
