import sys


def cut(beads):
    if not beads:
        yield []
    for end in range(1, len(beads) + 1):
        piece = beads[:end]
        if piece == piece[::-1]:
            for rest in cut(beads[end:]):
                yield [piece] + rest


def main():
    ways = [" ".join(way) for way in cut(sys.stdin.read().strip())]
    print(len(ways))
    print("\n".join(ways))


main()
