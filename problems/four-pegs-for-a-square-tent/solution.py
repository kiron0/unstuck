import sys


def main():
    lines = sys.stdin.read().split("\n")
    answers = []
    for line in lines[1:int(lines[0]) + 1]:
        numbers = list(map(int, line.split()))
        pegs = list(zip(numbers[::2], numbers[1::2]))
        gaps = []
        for i, (x, y) in enumerate(pegs):
            for a, b in pegs[:i]:
                gaps.append((x - a) ** 2 + (y - b) ** 2)
        gaps.sort()
        side = gaps[0]
        fine = side > 0 and gaps == [side] * 4 + [2 * side] * 2
        answers.append("yes" if fine else "no")
    print("\n".join(answers))


main()
