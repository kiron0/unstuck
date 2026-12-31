import sys


def main():
    _, people, plates = sys.stdin.read().split()
    waiting = {kind: people.count(kind) for kind in "SN"}
    for plate in plates:
        if waiting[plate] == 0:
            break
        waiting[plate] -= 1
    print(sum(waiting.values()))


main()
