def main():
    n, m = map(int, input().split())
    word = input().strip()
    width = m + 2
    board = "." * width + "".join(f".{input().strip()}." for _ in range(n)) + "." * width
    tiles = list(board)
    last = len(word) - 1

    def trace(tile, at):
        if tiles[tile] != word[at]:
            return 0
        if at == last:
            return 1
        tiles[tile] = "."
        ways = 0
        for step in (-width, width, -1, 1):
            ways += trace(tile + step, at + 1)
        tiles[tile] = word[at]
        return ways

    print(sum(trace(tile, 0) for tile in range(len(tiles))))


main()
