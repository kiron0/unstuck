def main():
    n = int(input())
    trees = [sum(1 << i for i, square in enumerate(input()) if square == "T") for _ in range(n)]

    def place(row, columns, left, right):
        if row == n:
            return 1
        count = 0
        free = trees[row] & ~(columns | left | right)
        while free:
            tree = free & -free
            free ^= tree
            count += place(row + 1, columns | tree, (left | tree) << 1, (right | tree) >> 1)
        return count

    print(place(0, 0, 0, 0))


main()
