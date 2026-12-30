import sys


def new_letters(before, word):
    shared = min(len(before), len(word))
    while not before.endswith(word[:shared]):
        shared -= 1
    return len(word) - shared


def main():
    words = set(sys.stdin.read().split()[1:])
    words = [word for word in words if not any(word != other and word in other for other in words)]
    n = len(words)
    extra = [[new_letters(before, word) for word in words] for before in words]

    best = [[10**9] * n for _ in range(1 << n)]
    for i, word in enumerate(words):
        best[1 << i][i] = len(word)
    for used in range(1, 1 << n):
        lasts = [i for i in range(n) if used >> i & 1]
        row = best[used]
        for word in range(n):
            if used >> word & 1:
                continue
            more = min(row[last] + extra[last][word] for last in lasts)
            best[used | 1 << word][word] = more
    print(min(best[-1]))


main()
