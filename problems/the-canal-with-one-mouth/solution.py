import sys


def main():
    _, *plan = map(int, sys.stdin.buffer.read().split())
    canal = []
    moves = []
    arrived = 0
    for boat in plan:
        while arrived < boat:
            arrived += 1
            canal.append(arrived)
            moves.append("i")
        if canal.pop() != boat:
            print(boat)
            return
        moves.append("o")
    print("".join(moves))


main()
