import sys


def longest_run(row):
    if row == 0:
        return 0
    levels = []
    length = 1
    while row:
        levels.append((length, row))
        row &= row >> length
        length *= 2
    length, row = levels.pop()
    while levels:
        step, starts = levels.pop()
        longer = row & (starts >> length)
        if longer:
            row = longer
            length += step
    return length


def main():
    sizes, cards, *lines = sys.stdin.read().strip().split("\n")
    row = int(cards[::-1].replace("R", "1").replace("W", "0"), 2)
    answers = []
    for line in lines:
        kind, start, end = map(int, line.split())
        ones = (1 << (end - start + 1)) - 1
        if kind == 1:
            row ^= ones << (start - 1)
        else:
            answers.append(longest_run((row >> (start - 1)) & ones))
    print("\n".join(map(str, answers)))


main()
