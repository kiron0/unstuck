import sys

LIMIT = 1000000007


def main():
    _, *heights = map(int, sys.stdin.read().split())
    answers = [0, 2]
    wide = split = 1
    for _ in range(max(heights) - 1):
        wide, split = (2 * wide + split) % LIMIT, (wide + 4 * split) % LIMIT
        answers.append((wide + split) % LIMIT)
    print("\n".join(str(answers[height]) for height in heights))


main()
