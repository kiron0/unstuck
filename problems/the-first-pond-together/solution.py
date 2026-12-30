import sys


def main():
    _, a, b, *ponds = map(int, sys.stdin.buffer.read().split())

    def way_from(pond):
        way = []
        while pond:
            way.append(pond)
            pond = ponds[pond - 1]
        return way

    shared = 0
    pond = 0
    for one, other in zip(reversed(way_from(a)), reversed(way_from(b))):
        if one != other:
            break
        pond = one
        shared += 1
    print(f"{pond} {shared}" if shared else "none")


main()
