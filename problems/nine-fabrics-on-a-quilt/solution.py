import sys


def check(rows):
    notes = set()
    for row in range(9):
        for column in range(9):
            fabric = rows[row][column]
            if fabric == ".":
                continue
            block = row // 3 * 3 + column // 3
            for note in (("row", row, fabric), ("column", column, fabric), ("block", block, fabric)):
                if note in notes:
                    return "clash"
                notes.add(note)
    return "fine"


def main():
    _, *rows = sys.stdin.read().split()
    print("\n".join(check(rows[i : i + 9]) for i in range(0, len(rows), 9)))


main()
