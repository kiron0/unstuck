import sys


def main():
    k, n, m, *data = map(int, sys.stdin.buffer.read().split())
    minutes = [0] + data[:k]
    first = data[k : k + n]
    second = data[k + n : k + n + m]

    above = [0] * (m + 1)
    for song in first:
        shared = minutes[song]
        row = [0]
        best = 0
        for j, other in enumerate(second):
            if song == other:
                best = above[j] + shared
            elif above[j + 1] > best:
                best = above[j + 1]
            row.append(best)
        above = row

    print(sum(minutes[song] for song in first + second) - above[m])


main()
