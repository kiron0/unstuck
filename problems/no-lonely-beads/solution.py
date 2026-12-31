import sys


def main():
    _, k, beads = sys.stdin.read().split()
    k = int(k)
    best = 0
    parts = [beads]
    while parts:
        part = parts.pop()
        if len(part) <= best:
            continue
        rare = next((bead for bead in sorted(set(part)) if part.count(bead) < k), None)
        if rare is None:
            best = len(part)
        else:
            parts.extend(part.split(rare))
    print(best)


main()
