import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    words = data[2:n + 2]
    newest = {}
    for number, word in enumerate(words, 1):
        starts = [word[:length] for length in range(1, len(word) + 1)]
        for cut in range(len(word)):
            end = word[cut:]
            for start in starts:
                newest[end, start] = number
    parts = data[n + 2:]
    print("\n".join(str(newest.get((end, start), 0)) for start, end in zip(parts[::2], parts[1::2])))


main()
