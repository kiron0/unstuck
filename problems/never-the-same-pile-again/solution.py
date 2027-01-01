import sys


def main():
    lines = sys.stdin.read().strip().split("\n")
    for line in lines[2::2]:
        piles = list(map(int, line.split()))
        total = sum(piles)
        largest = max(piles)
        first_wins = total % 2 == 1 or largest > total - largest
        print("first" if first_wins else "second")


main()
