import sys


def has_mild_day(book):
    waiting = []
    mild = float("-inf")
    for degrees in reversed(book):
        if degrees < mild:
            return True
        while waiting and waiting[-1] < degrees:
            mild = waiting.pop()
        waiting.append(degrees)
    return False


def main():
    lines = sys.stdin.read().split("\n")
    books = [list(map(int, line.split())) for line in lines[2:2 * int(lines[0]) + 1:2]]
    print("\n".join("yes" if has_mild_day(book) else "no" for book in books))


main()
