import sys


def main():
    lines = sys.stdin.read().split("\n")
    r, c, q = map(int, lines[0].split())

    sums = [[0] * (c + 1)]
    for line in lines[1 : r + 1]:
        above = sums[-1]
        row = [0]
        total = 0
        for j, flowers in enumerate(map(int, line.split()), 1):
            total += flowers
            row.append(above[j] + total)
        sums.append(row)

    answers = []
    for line in lines[r + 1 : r + 1 + q]:
        top, left, bottom, right = map(int, line.split())
        low = sums[bottom]
        high = sums[top - 1]
        answers.append(low[right] - low[left - 1] - high[right] + high[left - 1])

    print("\n".join(map(str, answers)))


main()
