import sys


def main():
    _, *log = map(int, sys.stdin.read().split())
    plays = {}
    first = {}
    best = (0, 0)
    for i, song in enumerate(log):
        plays[song] = plays.get(song, 0) + 1
        start = first.setdefault(song, i)
        best = max(best, (plays[song], start - i - 1))
    print(-best[1])


main()
