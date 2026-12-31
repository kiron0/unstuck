import sys


def main():
    n, _, text, *numbers = sys.stdin.read().split()
    n = int(n)
    inside = [[0] * n for _ in range(n + 1)]
    after = [True] * (n + 1)
    for a in range(n - 1, -1, -1):
        letter = text[a]
        same = [True] * (n + 1)
        row = inside[a]
        below = inside[a + 1]
        count = 0
        for b in range(a, n):
            if text[b] == letter and after[b]:
                count += 1
            else:
                same[b + 1] = False
            row[b] = below[b] + count
        after = same
    frames = list(map(int, numbers))
    print("\n".join(str(inside[a - 1][b - 1]) for a, b in zip(frames[::2], frames[1::2])))


main()
