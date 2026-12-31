import sys


def main():
    n, k, *songs = map(int, sys.stdin.read().split())
    last = {}
    broken = 0
    for place, song in enumerate(songs):
        if place - last.get(song, -n - 1) <= k:
            broken += 1
        last[song] = place
    print(broken)


main()
