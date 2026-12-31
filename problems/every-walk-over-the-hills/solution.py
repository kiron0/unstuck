import sys


def main():
    n, top = map(int, sys.stdin.read().split())
    walks = [("", 0)]
    for step in range(2 * n):
        longer = []
        for walk, height in walks:
            if height > 0:
                longer.append((walk + "d", height - 1))
            if height < top and height + 1 <= 2 * n - step - 1:
                longer.append((walk + "u", height + 1))
        walks = longer
    print("\n".join(walk for walk, _ in walks))


main()
