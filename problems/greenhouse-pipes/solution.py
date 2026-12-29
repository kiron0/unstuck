import sys


def main():
    sys.setrecursionlimit(10000)
    n, m = map(int, input().split())
    dry = [[column for column, plant in enumerate(input()) if plant == "#"] for _ in range(n)]
    partner = [-1] * m

    def place(row, asked):
        for column in dry[row]:
            if column in asked:
                continue
            asked.add(column)
            if partner[column] < 0 or place(partner[column], asked):
                partner[column] = row
                return True
        return False

    print(sum(place(row, set()) for row in range(n)))


main()
