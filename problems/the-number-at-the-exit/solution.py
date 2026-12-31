import sys


def main():
    n, _, *numbers = map(int, sys.stdin.buffer.read().split())
    doors = list(zip(numbers[::3], numbers[1::3], numbers[2::3]))
    links = [[] for _ in range(n + 1)]
    for a, b, flip in doors:
        links[a].append((b, flip))
        links[b].append((a, flip))

    notes = [-1] * (n + 1)
    notes[1] = 0
    rooms = [1]
    for room in rooms:
        for following, flip in links[room]:
            if notes[following] < 0:
                notes[following] = notes[room] ^ flip
                rooms.append(following)

    basis = [0] * 31
    for a, b, flip in doors:
        ring = notes[a] ^ notes[b] ^ flip
        while ring:
            digit = ring.bit_length()
            if not basis[digit]:
                basis[digit] = ring
                break
            ring ^= basis[digit]

    display = notes[n]
    for ring in reversed(basis):
        display = min(display, display ^ ring)
    print(display)


main()
