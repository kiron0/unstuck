import sys


def main():
    _, shelf, *planks = map(int, sys.stdin.read().split())
    planks.sort()

    def search(start, missing):
        if not missing:
            yield []
        before = 0
        for i in range(start, len(planks)):
            plank = planks[i]
            if plank > missing:
                break
            if plank != before:
                for rest in search(i + 1, missing - plank):
                    yield [plank, *rest]
            before = plank

    lines = [" ".join(map(str, choice)) for choice in search(0, shelf)]
    print("\n".join(lines) or "none")


main()
