import sys


def main():
    n, _, *numbers = map(int, sys.stdin.read().split())
    none = 10**15
    distance = [[0 if a == b else none for b in range(n)] for a in range(n)]
    ends = [0] * n
    total = 0
    for a, b, length in zip(numbers[::3], numbers[1::3], numbers[2::3]):
        total += length
        ends[a - 1] += 1
        ends[b - 1] += 1
        if length < distance[a - 1][b - 1]:
            distance[a - 1][b - 1] = distance[b - 1][a - 1] = length

    for over in range(n):
        middle = distance[over]
        for start in range(n):
            first = distance[start][over]
            distance[start] = [min(old, first + rest) for old, rest in zip(distance[start], middle)]

    odd = [i for i in range(n) if ends[i] % 2]
    extra = [none] * (1 << len(odd))
    extra[0] = 0
    for group in range(1, len(extra)):
        first = group.bit_length() - 1
        rest = group ^ (1 << first)
        row = distance[odd[first]]
        best = none
        for partner in range(first):
            if rest >> partner & 1:
                best = min(best, extra[rest ^ (1 << partner)] + row[odd[partner]])
        extra[group] = best
    print(total + extra[-1])


main()
