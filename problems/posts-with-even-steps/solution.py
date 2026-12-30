import sys


def main():
    _, *posts = map(int, sys.stdin.read().split())
    most = 1
    change = 0
    for step in range(-999, 1000):
        walks = [0] * 3000
        for post in posts:
            walks[post] = walks[post - step] + 1
        longest = max(walks)
        if longest > most:
            most = longest
            change = step
    print(most, change)


main()
