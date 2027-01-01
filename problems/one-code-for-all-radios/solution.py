import sys


def quietest(radios, place):
    if place < 0 or len(radios) == 1:
        return 0
    digit = 1 << place
    on = [radio for radio in radios if radio & digit]
    if not on or len(on) == len(radios):
        return quietest(radios, place - 1)
    off = [radio for radio in radios if not radio & digit]
    return digit + min(quietest(on, place - 1), quietest(off, place - 1))


def main():
    radios = set(map(int, sys.stdin.read().split()[1:]))
    print(quietest(list(radios), 29))


main()
