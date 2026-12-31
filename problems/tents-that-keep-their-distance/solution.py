import sys


def main():
    sys.setrecursionlimit(10000)
    h, w, *meadow = sys.stdin.read().split()
    h, w = int(h), int(w)
    free = {(r, c) for r in range(h) for c in range(w) if meadow[r][c] == "."}
    near = {
        (r, c): [spot for spot in ((r, c + 1), (r + 1, c), (r, c - 1), (r - 1, c)) if spot in free]
        for r, c in free if (r + c) % 2 == 0
    }
    partner = {}

    def pair(field):
        for spot in near[field]:
            if spot not in partner:
                partner[spot] = field
                return True
        for spot in near[field]:
            if spot not in asked:
                asked.add(spot)
                if pair(partner[spot]):
                    partner[spot] = field
                    return True
        return False

    alone = list(near)
    while True:
        asked = set()
        still = [field for field in alone if not pair(field)]
        if len(still) == len(alone):
            break
        alone = still
    print(len(free) - len(partner))


main()
