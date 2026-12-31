import sys
from collections import Counter


def main():
    _, k, *songs = sys.stdin.read().split()
    wishes = Counter(songs)
    best = sorted(wishes, key=lambda song: (-wishes[song], song))
    print("\n".join(f"{song} {wishes[song]}" for song in best[: int(k)]))


main()
