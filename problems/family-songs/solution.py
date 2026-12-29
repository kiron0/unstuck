import sys


def main():
    n, *data = map(int, sys.stdin.buffer.read().split())
    songs = [{song} for song in data[:n]]
    different = [0] * n
    for person in range(n - 1, 0, -1):
        own = songs[person]
        different[person] = len(own)
        parent = data[n + person - 1] - 1
        if len(own) > len(songs[parent]):
            own, songs[parent] = songs[parent], own
        songs[parent] |= own
        songs[person] = None
    different[0] = len(songs[0])
    print(*different)


main()
