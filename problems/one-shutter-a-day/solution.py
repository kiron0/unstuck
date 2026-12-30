import sys


def main():
    n, _, *questions = sys.stdin.read().split()
    n = int(n)
    answers = []
    for kind, what in zip(questions[::2], questions[1::2]):
        if kind == "1":
            day = int(what)
            answers.append(format(day ^ day >> 1, f"0{n}b"))
        else:
            digit = day = 0
            for window in what:
                digit ^= window == "1"
                day = 2 * day + digit
            answers.append(day)
    print(*answers, sep="\n")


main()
