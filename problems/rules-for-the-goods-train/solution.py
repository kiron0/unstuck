import re
import sys


def main():
    rule, _, *trains = sys.stdin.read().split()
    pieces = [(piece[0], len(piece) == 2) for piece in re.findall(r".\*?", rule)]

    for train in trains:
        before = [True]
        for sign, many in pieces:
            before.append(before[-1] and many)
        for wagon in train:
            fits = False
            now = [False]
            for j, (sign, many) in enumerate(pieces):
                same = sign == wagon or sign == "."
                if many:
                    fits = fits or (same and before[j + 1])
                else:
                    fits = same and before[j]
                now.append(fits)
            before = now
        print("yes" if before[-1] else "no")


main()
