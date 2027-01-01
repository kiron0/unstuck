import sys


def main():
    _, wanted, *days = map(int, sys.stdin.read().split())
    seen = {0}
    total = 0
    pages = 0
    for metres in days:
        total += metres
        if total - wanted in seen:
            pages += 1
            seen = set()
        seen.add(total)
    print(pages)


main()
