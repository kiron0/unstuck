import sys


def main():
    first, *rows = sys.stdin.read().split("\n")
    h, w = map(int, first.split())
    size = h * w
    pattern = [""] * size
    room = [{} for _ in range(size)]
    tickets = 0
    for r in range(h):
        for c in range(w):
            seat = r * w + c
            if rows[r][c] != ".":
                pattern[seat] = "A" if (rows[r][c] == "B") == ((r + c) % 2 == 0) else "B"
            for near, inside in ((seat + w, r + 1 < h), (seat + 1, c + 1 < w)):
                if inside:
                    room[seat][near] = room[near][seat] = 1
                    tickets += 1

    starts = [seat for seat in range(size) if pattern[seat] == "A"]

    def push():
        source = dict.fromkeys(starts, -1)
        queue = list(starts)
        for seat in queue:
            for near, free in room[seat].items():
                if not free or near in source:
                    continue
                source[near] = seat
                if pattern[near] == "B":
                    while source[near] >= 0:
                        before = source[near]
                        room[before][near] -= 1
                        room[near][before] += 1
                        near = before
                    return True
                queue.append(near)
        return False

    while push():
        tickets -= 1
    print(tickets)


main()
