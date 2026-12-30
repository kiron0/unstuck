import sys


def main():
    _, *words = sys.stdin.read().split()
    groups = {}
    for word in words:
        groups.setdefault("".join(sorted(word)), []).append(word)
    largest = max(groups.values(), key=len)
    print(len(groups), len(largest), largest[0])


main()
