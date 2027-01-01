import sys


def main():
    sys.setrecursionlimit(20000)
    input()
    heights = list(map(int, input().split()))

    def clear(part, ground):
        if not part:
            return 0
        level = min(part)
        lowest = part.index(level)
        moves = level - ground + clear(part[:lowest], level) + clear(part[lowest + 1:], level)
        return min(len(part), moves)

    print(clear(heights, 0))


main()
