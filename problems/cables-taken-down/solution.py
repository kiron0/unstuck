import sys


def main():
    n, *diary = map(int, sys.stdin.read().split())
    cables = [1] * (n + 1)
    for other in diary:
        cables[other] += 1

    pointer = 1
    while cables[pointer] != 1:
        pointer += 1

    lines = []
    following = pointer
    for other in diary:
        lines.append(f"{following} {other}")
        cables[following] -= 1
        cables[other] -= 1
        if cables[other] == 1 and other < pointer:
            following = other
        else:
            while cables[pointer] != 1:
                pointer += 1
            following = pointer
    lines.append(f"{following} {n}")
    print("\n".join(lines))


main()
