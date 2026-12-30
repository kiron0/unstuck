import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, d = data[:3]
    song = [0] + data[3 : 3 + 2 * n : 2]
    village = [0] + data[4 : 4 + 2 * n : 2]
    leaving = data[3 + 2 * n : 3 + 2 * n + d]
    gone = set(leaving)
    villages = [[] for _ in range(5002)]
    for i in range(1, n + 1):
        if i not in gone:
            villages[song[i]].append(village[i])

    plays = [0] * (m + 1)
    player = [0] * 5002

    def extend(start):
        came = [0] * (m + 1)
        queue = [start]
        for now in queue:
            for other in villages[now]:
                if came[other]:
                    continue
                came[other] = now
                if plays[other]:
                    queue.append(plays[other])
                    continue
                while other:
                    moved = came[other]
                    before = player[moved]
                    plays[other] = moved
                    player[moved] = other
                    other = before
                return True
        return False

    answers = []
    songs = 0
    for musician in reversed(leaving):
        while extend(songs + 1):
            songs += 1
        answers.append(songs)
        villages[song[musician]].append(village[musician])
    print(*reversed(answers))


main()
