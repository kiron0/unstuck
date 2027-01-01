import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    colours = list(map(int, lines[1].split()))
    above = [0, 0] + list(map(int, lines[2].split()))
    size = [1] * (n + 1)
    for group in range(n, 1, -1):
        size[above[group]] += size[group]
    first = [0] * (n + 1)
    free = [1] * (n + 1)
    for group in range(2, n + 1):
        parent = above[group]
        first[group] = free[parent]
        free[parent] += size[group]
        free[group] = first[group] + 1

    full = 1
    while full < n:
        full *= 2
    mask = [0] * (2 * full)
    note = [0] * (2 * full)
    for group in range(1, n + 1):
        mask[full + first[group]] = 1 << (colours[group - 1] - 1)
    for node in range(full - 1, 0, -1):
        mask[node] = mask[2 * node] | mask[2 * node + 1]

    def paint(node, low, high, start, end, bit):
        if start <= low and high <= end:
            mask[node] = note[node] = bit
            return
        left = 2 * node
        right = left + 1
        if note[node]:
            mask[left] = note[left] = mask[right] = note[right] = note[node]
            note[node] = 0
        middle = (low + high) // 2
        if start < middle:
            paint(left, low, middle, start, end, bit)
        if end > middle:
            paint(right, middle, high, start, end, bit)
        mask[node] = mask[left] | mask[right]

    def ask(node, low, high, start, end):
        if note[node]:
            return note[node]
        if start <= low and high <= end:
            return mask[node]
        middle = (low + high) // 2
        bits = 0
        if start < middle:
            bits = ask(2 * node, low, middle, start, end)
        if end > middle:
            bits |= ask(2 * node + 1, middle, high, start, end)
        return bits

    answers = []
    for line in lines[3:3 + q]:
        message = list(map(int, line.split()))
        start = first[message[1]]
        end = start + size[message[1]]
        if message[0] == 1:
            paint(1, 0, full, start, end, 1 << (message[2] - 1))
        else:
            answers.append(bin(ask(1, 0, full, start, end)).count("1"))
    print("\n".join(map(str, answers)))


main()
